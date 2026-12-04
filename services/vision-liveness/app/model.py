from __future__ import annotations

from dataclasses import dataclass
from pathlib import Path
from threading import Lock
from typing import Iterable

import cv2
import numpy as np
import onnxruntime as ort

from .config import Settings


@dataclass(frozen=True)
class FaceBox:
    x: int
    y: int
    width: int
    height: int
    confidence: float

    @property
    def xyxy(self) -> tuple[int, int, int, int]:
        return self.x, self.y, self.x + self.width, self.y + self.height

    def as_dict(self) -> dict[str, float | int]:
        return {
            "x": self.x,
            "y": self.y,
            "width": self.width,
            "height": self.height,
            "confidence": round(self.confidence, 6),
        }


@dataclass(frozen=True)
class ModelScore:
    model: str
    live: float
    spoof: float


class MiniFasOnnx:
    def __init__(self, model_path: Path, scale: float, name: str) -> None:
        if not model_path.is_file():
            raise FileNotFoundError(f"model not found: {model_path.name}")
        self.name = name
        self.scale = scale
        options = ort.SessionOptions()
        options.graph_optimization_level = ort.GraphOptimizationLevel.ORT_ENABLE_ALL
        options.intra_op_num_threads = 1
        options.inter_op_num_threads = 1
        self.session = ort.InferenceSession(
            str(model_path),
            sess_options=options,
            providers=["CPUExecutionProvider"],
        )
        input_cfg = self.session.get_inputs()[0]
        self.input_name = input_cfg.name
        shape = input_cfg.shape
        self.height = int(shape[2])
        self.width = int(shape[3])
        self.output_name = self.session.get_outputs()[0].name

    @staticmethod
    def _scaled_crop(image: np.ndarray, box: FaceBox, scale: float, width: int, height: int) -> np.ndarray:
        image_height, image_width = image.shape[:2]
        if box.width <= 0 or box.height <= 0:
            raise ValueError("invalid_face_box")
        safe_scale = min((image_height - 1) / box.height, (image_width - 1) / box.width, scale)
        new_width = box.width * safe_scale
        new_height = box.height * safe_scale
        center_x = box.x + box.width / 2
        center_y = box.y + box.height / 2
        x1 = max(0, int(center_x - new_width / 2))
        y1 = max(0, int(center_y - new_height / 2))
        x2 = min(image_width - 1, int(center_x + new_width / 2))
        y2 = min(image_height - 1, int(center_y + new_height / 2))
        if x2 <= x1 or y2 <= y1:
            raise ValueError("invalid_face_crop")
        crop = image[y1 : y2 + 1, x1 : x2 + 1]
        return cv2.resize(crop, (width, height), interpolation=cv2.INTER_LINEAR)

    def predict(self, image: np.ndarray, box: FaceBox) -> ModelScore:
        crop = self._scaled_crop(image, box, self.scale, self.width, self.height)
        tensor = np.transpose(crop.astype(np.float32), (2, 0, 1))[None, ...]
        logits = self.session.run([self.output_name], {self.input_name: tensor})[0]
        logits = np.asarray(logits, dtype=np.float64)
        logits -= np.max(logits, axis=1, keepdims=True)
        probabilities = np.exp(logits)
        probabilities /= probabilities.sum(axis=1, keepdims=True)
        live = float(probabilities[0, 1])
        spoof = float(max(probabilities[0, index] for index in range(probabilities.shape[1]) if index != 1))
        return ModelScore(model=self.name, live=live, spoof=spoof)


class PadModelBundle:
    def __init__(self, settings: Settings) -> None:
        for path in (
            settings.detector_config_path,
            settings.detector_model_path,
            settings.model_v1_path,
            settings.model_v2_path,
        ):
            if not path.is_file():
                raise FileNotFoundError(f"required model artifact not found: {path.name}")
        self.detector = cv2.dnn.readNetFromCaffe(
            str(settings.detector_config_path),
            str(settings.detector_model_path),
        )
        self.models = (
            MiniFasOnnx(settings.model_v1_path, scale=4.0, name="MiniFASNetV1SE"),
            MiniFasOnnx(settings.model_v2_path, scale=2.7, name="MiniFASNetV2"),
        )
        self.detector_confidence = settings.detector_confidence
        self.lock = Lock()

    def detect(self, image: np.ndarray) -> list[FaceBox]:
        height, width = image.shape[:2]
        aspect_ratio = width / max(height, 1)
        detector_image = image
        if width * height >= 192 * 192:
            detector_image = cv2.resize(
                image,
                (max(1, int(192 * np.sqrt(aspect_ratio))), max(1, int(192 / np.sqrt(aspect_ratio)))),
                interpolation=cv2.INTER_LINEAR,
            )
        blob = cv2.dnn.blobFromImage(detector_image, 1.0, mean=(104, 117, 123))
        with self.lock:
            self.detector.setInput(blob, "data")
            output = self.detector.forward("detection_out")
        detections = np.asarray(output).reshape(-1, 7)
        boxes: list[FaceBox] = []
        for detection in detections:
            confidence = float(detection[2])
            if confidence < self.detector_confidence:
                continue
            x1 = max(0, min(width - 1, int(detection[3] * width)))
            y1 = max(0, min(height - 1, int(detection[4] * height)))
            x2 = max(0, min(width - 1, int(detection[5] * width)))
            y2 = max(0, min(height - 1, int(detection[6] * height)))
            box_width = x2 - x1 + 1
            box_height = y2 - y1 + 1
            if box_width < 12 or box_height < 12:
                continue
            boxes.append(FaceBox(x1, y1, box_width, box_height, confidence))
        return sorted(boxes, key=lambda box: box.width * box.height, reverse=True)

    def score(self, image: np.ndarray, box: FaceBox) -> tuple[ModelScore, ...]:
        with self.lock:
            return tuple(model.predict(image, box) for model in self.models)

    @property
    def model_names(self) -> Iterable[str]:
        return tuple(model.name for model in self.models)
