from __future__ import annotations

from dataclasses import dataclass
from hashlib import sha256
from statistics import median
from time import perf_counter
from typing import Literal

import cv2
import numpy as np

from .config import Settings
from .model import FaceBox, ModelScore, PadModelBundle

Decision = Literal["live", "spoof", "inconclusive"]


@dataclass(frozen=True)
class Quality:
    sharpness: float
    brightness: float
    face_ratio: float
    usable: bool

    def as_dict(self) -> dict[str, float | bool]:
        return {
            "sharpness": round(self.sharpness, 3),
            "brightness": round(self.brightness, 3),
            "faceRatio": round(self.face_ratio, 6),
            "usable": self.usable,
        }


@dataclass(frozen=True)
class Observation:
    frame_index: int
    box: FaceBox
    quality: Quality
    scores: tuple[ModelScore, ...]
    crop_gray: np.ndarray

    @property
    def live_score(self) -> float:
        return float(np.mean([score.live for score in self.scores]))

    @property
    def spoof_score(self) -> float:
        return float(np.mean([score.spoof for score in self.scores]))

    @property
    def disagreement(self) -> float:
        values = [score.live for score in self.scores]
        return max(values) - min(values)


@dataclass(frozen=True)
class FrameResult:
    frame_index: int
    image: np.ndarray
    digest: str
    observations: tuple[Observation, ...]


class LivenessAnalyzer:
    def __init__(self, bundle: PadModelBundle, settings: Settings) -> None:
        self.bundle = bundle
        self.settings = settings

    @staticmethod
    def decode_jpeg(payload: bytes) -> np.ndarray:
        if len(payload) < 128:
            raise ValueError("frame_too_small")
        image = cv2.imdecode(np.frombuffer(payload, dtype=np.uint8), cv2.IMREAD_COLOR)
        if image is None or image.ndim != 3 or image.shape[0] < 64 or image.shape[1] < 64:
            raise ValueError("invalid_jpeg")
        return image

    @staticmethod
    def _crop_gray(image: np.ndarray, box: FaceBox) -> np.ndarray:
        x1, y1, x2, y2 = box.xyxy
        crop = image[max(0, y1):max(y1 + 1, y2), max(0, x1):max(x1 + 1, x2)]
        gray = cv2.cvtColor(crop, cv2.COLOR_BGR2GRAY)
        return cv2.resize(gray, (96, 96), interpolation=cv2.INTER_AREA)

    def _quality(self, image: np.ndarray, box: FaceBox) -> Quality:
        crop = self._crop_gray(image, box)
        sharpness = float(cv2.Laplacian(crop, cv2.CV_64F).var())
        brightness = float(np.mean(crop))
        height, width = image.shape[:2]
        face_ratio = float((box.width * box.height) / max(width * height, 1))
        usable = (
            sharpness >= self.settings.min_sharpness
            and self.settings.min_brightness <= brightness <= self.settings.max_brightness
            and self.settings.min_face_ratio <= face_ratio <= self.settings.max_face_ratio
        )
        return Quality(sharpness, brightness, face_ratio, usable)

    def analyze_frame(self, payload: bytes, frame_index: int) -> FrameResult:
        image = self.decode_jpeg(payload)
        observations: list[Observation] = []
        for box in self.bundle.detect(image):
            quality = self._quality(image, box)
            scores = self.bundle.score(image, box)
            observations.append(
                Observation(
                    frame_index=frame_index,
                    box=box,
                    quality=quality,
                    scores=scores,
                    crop_gray=self._crop_gray(image, box),
                )
            )
        return FrameResult(
            frame_index=frame_index,
            image=image,
            digest=sha256(payload).hexdigest(),
            observations=tuple(observations),
        )

    @staticmethod
    def _center_distance(left: FaceBox, right: FaceBox, image: np.ndarray) -> float:
        left_center = np.array([left.x + left.width / 2, left.y + left.height / 2])
        right_center = np.array([right.x + right.width / 2, right.y + right.height / 2])
        diagonal = float(np.hypot(image.shape[1], image.shape[0]))
        return float(np.linalg.norm(left_center - right_center) / max(diagonal, 1.0))

    def _match_track(self, latest: Observation, frames: list[FrameResult]) -> list[Observation]:
        track = [latest]
        reference = latest
        for frame in reversed(frames[:-1]):
            candidates = []
            for candidate in frame.observations:
                area_ratio = (candidate.box.width * candidate.box.height) / max(
                    reference.box.width * reference.box.height,
                    1,
                )
                distance = self._center_distance(reference.box, candidate.box, frame.image)
                if 0.35 <= area_ratio <= 2.8 and distance <= 0.18:
                    candidates.append((distance, candidate))
            if not candidates:
                continue
            reference = min(candidates, key=lambda item: item[0])[1]
            track.append(reference)
        return list(reversed(track))

    @staticmethod
    def _motion_score(track: list[Observation]) -> float:
        if len(track) < 2:
            return 0.0
        scores = [
            float(np.mean(cv2.absdiff(previous.crop_gray, current.crop_gray)) / 255.0)
            for previous, current in zip(track, track[1:])
        ]
        return float(median(scores))

    def _classify_track(self, track_id: int, track: list[Observation]) -> dict[str, object]:
        latest = track[-1]
        live_scores = [observation.live_score for observation in track]
        spoof_scores = [observation.spoof_score for observation in track]
        disagreement = max(observation.disagreement for observation in track)
        motion_score = self._motion_score(track)
        usable_frames = sum(1 for observation in track if observation.quality.usable)
        stable = len(track) >= self.settings.min_frames
        quality_ok = usable_frames >= self.settings.min_frames
        live_score = float(median(live_scores))
        spoof_score = float(median(spoof_scores))
        live_floor_ok = min(live_scores) >= self.settings.live_floor
        ensemble_ok = disagreement <= self.settings.max_ensemble_disagreement
        motion_ok = motion_score >= self.settings.min_motion_score

        signals: list[str] = []
        if stable:
            signals.append("face_track_stable")
        if quality_ok:
            signals.append("quality_approved")
        if live_floor_ok:
            signals.append("live_floor_approved")
        if ensemble_ok:
            signals.append("ensemble_consistent")
        if motion_ok:
            signals.append("temporal_motion_present")

        if spoof_score >= self.settings.spoof_threshold:
            decision: Decision = "spoof"
            reason = "pad_spoof_threshold"
            signals.append("presentation_attack_suspected")
        elif (
            stable
            and quality_ok
            and live_score >= self.settings.live_threshold
            and live_floor_ok
            and ensemble_ok
            and motion_ok
        ):
            decision = "live"
            reason = "temporal_pad_approved"
            signals.append("live_sequence_approved")
        else:
            decision = "inconclusive"
            reason = "insufficient_temporal_or_quality_evidence"

        model_scores = {
            score.model: round(float(median([
                observation_score.live
                for observation in track
                for observation_score in observation.scores
                if observation_score.model == score.model
            ])), 6)
            for score in latest.scores
        }
        return {
            "trackId": f"face-{track_id + 1}",
            "decision": decision,
            "reason": reason,
            "score": round(live_score, 6),
            "spoofScore": round(spoof_score, 6),
            "framesObserved": len(track),
            "motionScore": round(motion_score, 6),
            "ensembleDisagreement": round(disagreement, 6),
            "latestBox": latest.box.as_dict(),
            "quality": {
                "usableFrames": usable_frames,
                "sharpnessMedian": round(float(median([item.quality.sharpness for item in track])), 3),
                "brightnessMedian": round(float(median([item.quality.brightness for item in track])), 3),
                "faceRatioMedian": round(float(median([item.quality.face_ratio for item in track])), 6),
            },
            "modelLiveScores": model_scores,
            "signals": signals,
        }

    def analyze(self, payloads: list[bytes], session_id: str, camera_ref: str) -> dict[str, object]:
        started = perf_counter()
        frames = [self.analyze_frame(payload, index) for index, payload in enumerate(payloads)]
        unique_frames = len({frame.digest for frame in frames})
        latest = frames[-1]
        faces = [
            self._classify_track(index, self._match_track(observation, frames))
            for index, observation in enumerate(latest.observations)
        ]

        if unique_frames < self.settings.min_frames:
            decision: Decision = "inconclusive"
            reason = "repeated_frames"
        elif not faces:
            decision = "inconclusive"
            reason = "no_face_in_latest_frame"
        elif any(face["decision"] == "spoof" for face in faces):
            decision = "spoof"
            reason = "one_or_more_spoof_faces"
        elif all(face["decision"] == "live" for face in faces):
            decision = "live"
            reason = "all_faces_live"
        else:
            decision = "inconclusive"
            reason = "one_or_more_inconclusive_faces"

        scores = [float(face["score"]) for face in faces]
        aggregate_score = min(scores) if scores else 0.0
        return {
            "sessionId": session_id,
            "cameraRef": camera_ref,
            "decision": decision,
            "reason": reason,
            "score": round(aggregate_score, 6),
            "modelVersion": self.settings.model_version,
            "framesReceived": len(payloads),
            "uniqueFrames": unique_frames,
            "faces": faces,
            "processingMs": round((perf_counter() - started) * 1000),
            "retained": False,
        }
