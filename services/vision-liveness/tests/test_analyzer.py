from __future__ import annotations

from dataclasses import replace
from pathlib import Path
import sys

import cv2
import numpy as np

SERVICE_DIR = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(SERVICE_DIR))

from app.analyzer import LivenessAnalyzer
from app.config import settings
from app.model import FaceBox, ModelScore


class FakeBundle:
    def __init__(self, live: float = 0.95, spoof: float = 0.03, faces: int = 1) -> None:
        self.live = live
        self.spoof = spoof
        self.faces = faces

    def detect(self, image: np.ndarray) -> list[FaceBox]:
        if self.faces <= 0:
            return []
        boxes = [FaceBox(60, 40, 100, 120, 0.99)]
        if self.faces > 1:
            boxes.append(FaceBox(180, 50, 90, 110, 0.98))
        return boxes

    def score(self, image: np.ndarray, box: FaceBox) -> tuple[ModelScore, ...]:
        return (
            ModelScore("MiniFASNetV1SE", self.live, self.spoof),
            ModelScore("MiniFASNetV2", self.live - 0.02, self.spoof + 0.01),
        )


def jpeg_frame(offset: int, flat: bool = False) -> bytes:
    image = np.full((220, 320, 3), 115, dtype=np.uint8)
    if not flat:
        for row in range(40, 160, 8):
            color = 220 if (row // 8 + offset) % 2 else 35
            cv2.rectangle(image, (60 + offset, row), (160 + offset, row + 5), (color, color, color), -1)
    ok, encoded = cv2.imencode(".jpg", image, [cv2.IMWRITE_JPEG_QUALITY, 92])
    assert ok
    return encoded.tobytes()


def analyzer(bundle: FakeBundle) -> LivenessAnalyzer:
    return LivenessAnalyzer(
        bundle,
        replace(
            settings,
            min_sharpness=0.0,
            min_brightness=0.0,
            max_brightness=255.0,
            min_face_ratio=0.001,
            min_motion_score=0.0001,
        ),
    )


def test_live_requires_unique_temporal_frames() -> None:
    result = analyzer(FakeBundle()).analyze(
        [jpeg_frame(0), jpeg_frame(3), jpeg_frame(6)],
        "session-live",
        "camera-1",
    )
    assert result["decision"] == "live"
    assert result["retained"] is False
    assert result["uniqueFrames"] == 3
    assert result["faces"][0]["framesObserved"] == 3


def test_repeated_frames_are_inconclusive() -> None:
    frame = jpeg_frame(0)
    result = analyzer(FakeBundle()).analyze([frame, frame, frame], "session-repeat", "camera-1")
    assert result["decision"] == "inconclusive"
    assert result["reason"] == "repeated_frames"


def test_spoof_wins_over_identity_or_motion() -> None:
    result = analyzer(FakeBundle(live=0.04, spoof=0.96)).analyze(
        [jpeg_frame(0), jpeg_frame(3), jpeg_frame(6)],
        "session-spoof",
        "camera-2",
    )
    assert result["decision"] == "spoof"
    assert result["faces"][0]["reason"] == "pad_spoof_threshold"


def test_no_face_is_inconclusive() -> None:
    result = analyzer(FakeBundle(faces=0)).analyze(
        [jpeg_frame(0), jpeg_frame(3), jpeg_frame(6)],
        "session-no-face",
        "camera-3",
    )
    assert result["decision"] == "inconclusive"
    assert result["reason"] == "no_face_in_latest_frame"


def test_one_spoof_face_blocks_multi_face_sequence() -> None:
    bundle = FakeBundle(faces=2)
    original_score = bundle.score

    def score(image: np.ndarray, box: FaceBox) -> tuple[ModelScore, ...]:
        if box.x > 100:
            return (
                ModelScore("MiniFASNetV1SE", 0.03, 0.97),
                ModelScore("MiniFASNetV2", 0.04, 0.96),
            )
        return original_score(image, box)

    bundle.score = score  # type: ignore[method-assign]
    result = analyzer(bundle).analyze(
        [jpeg_frame(0), jpeg_frame(3), jpeg_frame(6)],
        "session-multi",
        "camera-4",
    )
    assert result["decision"] == "spoof"
    assert len(result["faces"]) == 2
