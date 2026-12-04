from dataclasses import dataclass
import os
from pathlib import Path


BASE_DIR = Path(__file__).resolve().parent.parent


def _env_float(name: str, default: float) -> float:
    value = float(os.getenv(name, str(default)))
    if not 0 <= value <= 1_000_000:
        raise ValueError(f"invalid {name}")
    return value


def _env_int(name: str, default: int) -> int:
    value = int(os.getenv(name, str(default)))
    if value < 0:
        raise ValueError(f"invalid {name}")
    return value


@dataclass(frozen=True)
class Settings:
    model_v1_path: Path = Path(
        os.getenv("PAD_MODEL_V1_PATH", str(BASE_DIR / "models" / "MiniFASNetV1SE.onnx"))
    )
    model_v2_path: Path = Path(
        os.getenv("PAD_MODEL_V2_PATH", str(BASE_DIR / "models" / "MiniFASNetV2.onnx"))
    )
    detector_model_path: Path = Path(
        os.getenv(
            "PAD_DETECTOR_MODEL_PATH",
            str(BASE_DIR / "models" / "Widerface-RetinaFace.caffemodel"),
        )
    )
    detector_config_path: Path = Path(
        os.getenv("PAD_DETECTOR_CONFIG_PATH", str(BASE_DIR / "models" / "deploy.prototxt"))
    )
    model_version: str = os.getenv("PAD_MODEL_VERSION", "minifas-ensemble-2026.09.1")

    identity_detector_path: Path = Path(
        os.getenv(
            "IDENTITY_DETECTOR_PATH",
            str(BASE_DIR / "models" / "face_detection_yunet_2023mar.onnx"),
        )
    )
    identity_model_path: Path = Path(
        os.getenv(
            "IDENTITY_MODEL_PATH",
            str(BASE_DIR / "models" / "face_recognition_sface_2021dec.onnx"),
        )
    )
    identity_model_version: str = os.getenv("IDENTITY_MODEL_VERSION", "opencv-sface-2021dec")
    identity_detector_confidence: float = _env_float("IDENTITY_DETECTOR_CONFIDENCE", 0.85)
    identity_detector_nms: float = _env_float("IDENTITY_DETECTOR_NMS", 0.3)
    identity_detector_top_k: int = _env_int("IDENTITY_DETECTOR_TOP_K", 100)
    identity_cosine_threshold: float = _env_float("IDENTITY_COSINE_THRESHOLD", 0.52)
    identity_min_margin: float = _env_float("IDENTITY_MIN_MARGIN", 0.08)
    identity_max_subjects: int = _env_int("IDENTITY_MAX_SUBJECTS", 10_000)
    identity_max_templates_per_subject: int = _env_int("IDENTITY_MAX_TEMPLATES_PER_SUBJECT", 3)
    identity_max_enrollment_images: int = _env_int("IDENTITY_MAX_ENROLLMENT_IMAGES", 3)
    identity_max_batch_subjects: int = _env_int("IDENTITY_MAX_BATCH_SUBJECTS", 25)
    identity_gallery_max_total_bytes: int = _env_int(
        "IDENTITY_GALLERY_MAX_TOTAL_BYTES", 24 * 1024 * 1024
    )

    min_frames: int = _env_int("PAD_MIN_FRAMES", 3)
    max_frames: int = _env_int("PAD_MAX_FRAMES", 5)
    max_frame_bytes: int = _env_int("PAD_MAX_FRAME_BYTES", 3 * 1024 * 1024)
    max_total_bytes: int = _env_int("PAD_MAX_TOTAL_BYTES", 12 * 1024 * 1024)
    min_temporal_span_ms: int = _env_int("PAD_MIN_TEMPORAL_SPAN_MS", 900)
    max_temporal_span_ms: int = _env_int("PAD_MAX_TEMPORAL_SPAN_MS", 15_000)
    max_frame_gap_ms: int = _env_int("PAD_MAX_FRAME_GAP_MS", 8_000)
    detector_confidence: float = _env_float("PAD_FACE_DETECTION_CONFIDENCE", 0.65)
    live_threshold: float = _env_float("PAD_LIVE_THRESHOLD", 0.82)
    live_floor: float = _env_float("PAD_LIVE_FLOOR", 0.62)
    spoof_threshold: float = _env_float("PAD_SPOOF_THRESHOLD", 0.78)
    max_ensemble_disagreement: float = _env_float("PAD_MAX_ENSEMBLE_DISAGREEMENT", 0.28)
    min_sharpness: float = _env_float("PAD_MIN_SHARPNESS", 30.0)
    min_brightness: float = _env_float("PAD_MIN_BRIGHTNESS", 25.0)
    max_brightness: float = _env_float("PAD_MAX_BRIGHTNESS", 235.0)
    min_face_ratio: float = _env_float("PAD_MIN_FACE_RATIO", 0.018)
    max_face_ratio: float = _env_float("PAD_MAX_FACE_RATIO", 0.72)
    min_motion_score: float = _env_float("PAD_MIN_MOTION_SCORE", 0.003)
    request_timeout_seconds: int = _env_int("PAD_REQUEST_TIMEOUT_SECONDS", 25)


settings = Settings()
