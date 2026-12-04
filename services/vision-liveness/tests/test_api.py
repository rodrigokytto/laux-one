from __future__ import annotations

from pathlib import Path
import sys

import cv2
import numpy as np
from fastapi.testclient import TestClient

SERVICE_DIR = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(SERVICE_DIR))

from app.config import settings
from app.main import app
from app.recognition import DetectedFace, FaceGallery, RecognitionFace


class FakeRecognizer:
    model_version = "fake-sface"

    def extract(self, image: np.ndarray) -> list[RecognitionFace]:
        height, width = image.shape[:2]
        return [RecognitionFace(
            box={"x": 0, "y": 0, "width": width, "height": height, "confidence": 0.99},
            embedding=np.asarray([1.0, 0.0, 0.0], dtype=np.float32),
            detector_confidence=0.99,
        )]


class FakeReadinessRecognizer:
    model_version = "fake-sface"

    def detect(self, image: np.ndarray) -> list[DetectedFace]:
        return [DetectedFace(
            box={"x": 16, "y": 16, "width": 48, "height": 48, "confidence": 0.98},
            detector_confidence=0.98,
        )]


class FakeNoFaceRecognizer:
    model_version = "fake-sface"

    def detect(self, image: np.ndarray) -> list[DetectedFace]:
        return []


class FakeLiveAnalyzer:
    def analyze(self, payloads: list[bytes], session_id: str, camera_ref: str) -> dict[str, object]:
        return {
            "sessionId": session_id,
            "cameraRef": camera_ref,
            "decision": "live",
            "reason": "test_live",
            "score": 0.97,
            "modelVersion": "test-model",
            "framesReceived": len(payloads),
            "uniqueFrames": len(payloads),
            "faces": [{"box": {"x": 0, "y": 0, "width": 80, "height": 80}, "decision": "live", "score": 0.97, "signals": ["temporal_motion"]}],
            "processingMs": 1,
            "retained": False,
        }


class FakeAnalyzer:
    def analyze(self, payloads: list[bytes], session_id: str, camera_ref: str) -> dict[str, object]:
        return {
            "sessionId": session_id,
            "cameraRef": camera_ref,
            "decision": "inconclusive",
            "reason": "test",
            "score": 0.0,
            "modelVersion": "test-model",
            "framesReceived": len(payloads),
            "uniqueFrames": len(payloads),
            "faces": [],
            "processingMs": 1,
            "retained": False,
        }


def jpeg() -> bytes:
    image = np.full((80, 80, 3), 127, dtype=np.uint8)
    ok, encoded = cv2.imencode(".jpg", image)
    assert ok
    return encoded.tobytes()


def readiness_jpeg() -> bytes:
    grid = np.indices((80, 80)).sum(axis=0) % 2
    image = np.repeat((grid * 255).astype(np.uint8)[:, :, None], 3, axis=2)
    ok, encoded = cv2.imencode(".jpg", image)
    assert ok
    return encoded.tobytes()


def multipart_frames(count: int) -> list[tuple[str, tuple[str, bytes, str]]]:
    return [("frames", (f"frame-{index}.jpg", jpeg(), "image/jpeg")) for index in range(count)]


def test_health_and_version_do_not_expose_docs_or_storage() -> None:
    with TestClient(app) as client:
        health = client.get("/health")
        assert health.status_code == 200
        assert health.json()["service"] == "ultra-liveness"
        assert health.headers["cache-control"] == "no-store"
        ready = client.get("/ready")
        assert ready.json()["ready"] is True
        assert ready.json()["retainsFrames"] is False
        assert client.get("/docs").status_code == 404
        assert client.get("/openapi.json").status_code == 404


def test_face_readiness_accepts_one_usable_face_without_retaining_frame() -> None:
    with TestClient(app) as client:
        client.app.state.recognizer = FakeReadinessRecognizer()
        response = client.post(
            "/v1/face/readiness",
            data={"cameraRef": "camera-42"},
            files={"frame": ("frame.jpg", readiness_jpeg(), "image/jpeg")},
        )
        assert response.status_code == 200
        body = response.json()
        assert body["ready"] is True
        assert body["reason"] == "ready"
        assert body["faceCount"] == 1
        assert body["retained"] is False
        assert body["autoRegistersPoint"] is False
        assert "subjectRef" not in body


def test_face_readiness_fails_closed_when_no_face_is_present() -> None:
    with TestClient(app) as client:
        client.app.state.recognizer = FakeNoFaceRecognizer()
        response = client.post(
            "/v1/face/readiness",
            data={"cameraRef": "camera-42"},
            files={"frame": ("frame.jpg", readiness_jpeg(), "image/jpeg")},
        )
        assert response.status_code == 200
        body = response.json()
        assert body["ready"] is False
        assert body["reason"] == "no_face"
        assert body["faceCount"] == 0
        assert body["retained"] is False


def test_valid_session_returns_retained_false() -> None:
    with TestClient(app) as client:
        client.app.state.analyzer = FakeAnalyzer()
        response = client.post(
            "/v1/liveness/session",
            data={
                "sessionId": "session-1234",
                "cameraRef": "camera-42",
                "timestamps": "1000,1600,2200",
            },
            files=multipart_frames(3),
        )
        assert response.status_code == 200
        assert response.json()["retained"] is False
        assert response.json()["framesReceived"] == 3


def test_private_gallery_returns_identity_only_after_live_decision() -> None:
    with TestClient(app) as client:
        recognizer = FakeRecognizer()
        client.app.state.recognizer = recognizer
        client.app.state.gallery = FaceGallery(settings)
        start = client.post("/v1/gallery/sync", json={"mode": "start", "syncId": "sync-12345678", "entries": []})
        assert start.status_code == 200
        batch = client.post("/v1/gallery/sync", json={
            "mode": "batch",
            "syncId": "sync-12345678",
            "entries": [{"subjectRef": "fg-opaque-12345678", "imagesBase64": [__import__("base64").b64encode(jpeg()).decode("ascii")]}],
        })
        assert batch.status_code == 200
        assert batch.json()["results"] == [{"subjectRef": "fg-opaque-12345678", "status": "synced"}]
        commit = client.post("/v1/gallery/sync", json={"mode": "commit", "syncId": "sync-12345678", "entries": []})
        assert commit.status_code == 200
        assert commit.json()["subjects"] == 1
        client.app.state.analyzer = FakeLiveAnalyzer()
        response = client.post(
            "/v1/liveness/session",
            data={"sessionId": "session-identity", "cameraRef": "camera-42", "timestamps": "1000,1600,2200"},
            files=multipart_frames(3),
        )
        assert response.status_code == 200
        body = response.json()
        assert body["decision"] == "live"
        assert body["identity"]["decision"] == "matched"
        assert body["identity"]["subjectRef"] == "fg-opaque-12345678"
        assert "cpf" not in str(body).lower()
        assert "name" not in str(body).lower()


def test_rejects_short_or_non_monotonic_temporal_sequence() -> None:
    with TestClient(app) as client:
        client.app.state.analyzer = FakeAnalyzer()
        short = client.post(
            "/v1/liveness/session",
            data={"sessionId": "session-short", "cameraRef": "camera-1", "timestamps": "1000,1200,1400"},
            files=multipart_frames(3),
        )
        assert short.status_code == 422
        assert short.json()["detail"] == "temporal_window_too_short"
        reversed_time = client.post(
            "/v1/liveness/session",
            data={"sessionId": "session-order", "cameraRef": "camera-1", "timestamps": "1000,2200,1800"},
            files=multipart_frames(3),
        )
        assert reversed_time.status_code == 422
        assert reversed_time.json()["detail"] == "timestamps_not_monotonic"


def test_rejects_invalid_identifiers_and_non_jpeg() -> None:
    with TestClient(app) as client:
        client.app.state.analyzer = FakeAnalyzer()
        invalid_id = client.post(
            "/v1/liveness/session",
            data={"sessionId": "../../secret", "cameraRef": "camera-1", "timestamps": "1000,1600,2200"},
            files=multipart_frames(3),
        )
        assert invalid_id.status_code == 422
        invalid_media = client.post(
            "/v1/liveness/session",
            data={"sessionId": "session-media", "cameraRef": "camera-1", "timestamps": "1000,1600,2200"},
            files=[("frames", (f"frame-{index}.png", b"not-an-image", "image/png")) for index in range(3)],
        )
        assert invalid_media.status_code == 415
