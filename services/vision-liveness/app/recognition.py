from __future__ import annotations

from dataclasses import dataclass
from threading import RLock
from typing import Iterable

import cv2
import numpy as np

from .config import Settings


@dataclass(frozen=True)
class DetectedFace:
    box: dict[str, int | float]
    detector_confidence: float


@dataclass(frozen=True)
class RecognitionFace(DetectedFace):
    embedding: np.ndarray


@dataclass(frozen=True)
class IdentityMatch:
    subject_ref: str | None
    similarity: float
    runner_up_similarity: float | None
    margin: float | None
    decision: str

    def as_dict(self) -> dict[str, object]:
        return {
            "subjectRef": self.subject_ref,
            "similarity": round(self.similarity, 6),
            "runnerUpSimilarity": None if self.runner_up_similarity is None else round(self.runner_up_similarity, 6),
            "margin": None if self.margin is None else round(self.margin, 6),
            "decision": self.decision,
        }


class SFaceRecognizer:
    def __init__(self, settings: Settings) -> None:
        for path in (settings.identity_detector_path, settings.identity_model_path):
            if not path.is_file():
                raise FileNotFoundError(f"required identity model artifact not found: {path.name}")
        self.detector = cv2.FaceDetectorYN.create(
            str(settings.identity_detector_path),
            "",
            (320, 320),
            settings.identity_detector_confidence,
            settings.identity_detector_nms,
            settings.identity_detector_top_k,
        )
        self.recognizer = cv2.FaceRecognizerSF.create(str(settings.identity_model_path), "")
        self.lock = RLock()
        self.model_version = settings.identity_model_version

    @staticmethod
    def _normalize(feature: np.ndarray) -> np.ndarray:
        vector = np.asarray(feature, dtype=np.float32).reshape(-1)
        norm = float(np.linalg.norm(vector))
        if not np.isfinite(norm) or norm <= 1e-9:
            raise ValueError("invalid_embedding")
        return vector / norm

    def _detect_rows(self, image: np.ndarray) -> list[np.ndarray]:
        height, width = image.shape[:2]
        if height < 64 or width < 64:
            raise ValueError("image_too_small")
        self.detector.setInputSize((width, height))
        _, detected = self.detector.detect(image)
        if detected is None:
            return []
        return [row for row in np.asarray(detected, dtype=np.float32)]

    @staticmethod
    def _box(row: np.ndarray) -> dict[str, int | float]:
        x, y, box_width, box_height = [int(round(float(value))) for value in row[:4]]
        return {
            "x": max(0, x),
            "y": max(0, y),
            "width": max(1, box_width),
            "height": max(1, box_height),
            "confidence": round(float(row[14]), 6),
        }

    def detect(self, image: np.ndarray) -> list[DetectedFace]:
        with self.lock:
            faces = [
                DetectedFace(box=self._box(row), detector_confidence=float(row[14]))
                for row in self._detect_rows(image)
            ]
        return sorted(faces, key=lambda face: int(face.box["width"]) * int(face.box["height"]), reverse=True)

    def extract(self, image: np.ndarray) -> list[RecognitionFace]:
        with self.lock:
            faces: list[RecognitionFace] = []
            for row in self._detect_rows(image):
                aligned = self.recognizer.alignCrop(image, row)
                feature = self.recognizer.feature(aligned)
                faces.append(
                    RecognitionFace(
                        box=self._box(row),
                        detector_confidence=float(row[14]),
                        embedding=self._normalize(feature),
                    )
                )
        return sorted(faces, key=lambda face: int(face.box["width"]) * int(face.box["height"]), reverse=True)


class FaceGallery:
    def __init__(self, settings: Settings) -> None:
        self._templates: dict[str, tuple[np.ndarray, ...]] = {}
        self._lock = RLock()
        self._staging_id: str | None = None
        self._staging: dict[str, tuple[np.ndarray, ...]] = {}
        self.threshold = settings.identity_cosine_threshold
        self.min_margin = settings.identity_min_margin
        self.max_subjects = settings.identity_max_subjects
        self.max_templates_per_subject = settings.identity_max_templates_per_subject
        self.version = 0

    @staticmethod
    def _normalize(feature: np.ndarray) -> np.ndarray:
        vector = np.asarray(feature, dtype=np.float32).reshape(-1)
        norm = float(np.linalg.norm(vector))
        if not np.isfinite(norm) or norm <= 1e-9:
            raise ValueError("invalid_embedding")
        return vector / norm

    def start_rebuild(self, sync_id: str) -> dict[str, int]:
        with self._lock:
            self._staging_id = sync_id
            self._staging = {}
            return {"stagedSubjects": 0, "stagedTemplates": 0}

    def stage(self, sync_id: str, entries: dict[str, Iterable[np.ndarray]]) -> dict[str, int]:
        with self._lock:
            if self._staging_id != sync_id:
                raise ValueError("invalid_gallery_sync")
            for subject_ref, features in entries.items():
                templates = tuple(self._normalize(feature) for feature in features)
                if templates:
                    self._staging[subject_ref] = templates[: self.max_templates_per_subject]
            if len(self._staging) > self.max_subjects:
                raise ValueError("gallery_subject_limit_exceeded")
            return {
                "stagedSubjects": len(self._staging),
                "stagedTemplates": sum(len(items) for items in self._staging.values()),
            }

    def commit_rebuild(self, sync_id: str) -> dict[str, int]:
        with self._lock:
            if self._staging_id != sync_id:
                raise ValueError("invalid_gallery_sync")
            self._templates = dict(self._staging)
            self._staging_id = None
            self._staging = {}
            self.version += 1
            return self.stats()

    def abort_rebuild(self, sync_id: str) -> dict[str, int]:
        with self._lock:
            if self._staging_id == sync_id:
                self._staging_id = None
                self._staging = {}
            return self.stats()

    def upsert(self, subject_ref: str, features: Iterable[np.ndarray]) -> dict[str, int]:
        templates = tuple(self._normalize(feature) for feature in features)
        if not templates:
            raise ValueError("no_valid_templates")
        with self._lock:
            if subject_ref not in self._templates and len(self._templates) >= self.max_subjects:
                raise ValueError("gallery_subject_limit_exceeded")
            self._templates[subject_ref] = templates[: self.max_templates_per_subject]
            self.version += 1
            return self.stats()

    def delete(self, subject_ref: str) -> dict[str, int]:
        with self._lock:
            self._templates.pop(subject_ref, None)
            self.version += 1
            return self.stats()

    def stats(self) -> dict[str, int]:
        with self._lock:
            return {
                "subjects": len(self._templates),
                "templates": sum(len(items) for items in self._templates.values()),
                "version": self.version,
            }

    def identify(self, feature: np.ndarray) -> IdentityMatch:
        probe = self._normalize(feature)
        with self._lock:
            if not self._templates:
                return IdentityMatch(None, 0.0, None, None, "gallery_empty")
            ranked = sorted(
                (
                    (max(float(np.dot(probe, template)) for template in templates), subject_ref)
                    for subject_ref, templates in self._templates.items()
                ),
                reverse=True,
            )
        best_score, best_ref = ranked[0]
        runner_up = ranked[1][0] if len(ranked) > 1 else None
        margin = best_score - runner_up if runner_up is not None else None
        if best_score < self.threshold:
            return IdentityMatch(None, best_score, runner_up, margin, "below_threshold")
        if margin is not None and margin < self.min_margin:
            return IdentityMatch(None, best_score, runner_up, margin, "ambiguous")
        return IdentityMatch(best_ref, best_score, runner_up, margin, "matched")
