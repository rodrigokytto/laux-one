import asyncio
import base64
import binascii
from contextlib import asynccontextmanager
from hashlib import sha256
from json import JSONDecodeError
import logging
import re
from time import perf_counter

import cv2
import numpy as np
from fastapi import FastAPI, File, Form, HTTPException, Request, UploadFile
from fastapi.responses import JSONResponse
from pydantic import BaseModel, ConfigDict, Field, ValidationError
from pydantic.alias_generators import to_camel

from .analyzer import LivenessAnalyzer
from .config import settings
from .model import PadModelBundle
from .recognition import FaceGallery, SFaceRecognizer


logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
logger = logging.getLogger("laux-vision-liveness")
SAFE_REFERENCE = re.compile(r"^[A-Za-z0-9._:-]{1,96}$")
MAX_HTTP_BODY_BYTES = max(settings.max_total_bytes, settings.identity_gallery_max_total_bytes) + 1024 * 1024


class GalleryEntry(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True, alias_generator=to_camel)
    subject_ref: str
    images_base64: list[str] = Field(min_length=1)


class GallerySyncRequest(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True, alias_generator=to_camel)
    mode: str = "upsert"
    sync_id: str | None = None
    entries: list[GalleryEntry] = Field(default_factory=list)


@asynccontextmanager
async def lifespan(app: FastAPI):
    started = perf_counter()
    bundle = PadModelBundle(settings)
    recognizer = SFaceRecognizer(settings)
    app.state.analyzer = LivenessAnalyzer(bundle, settings)
    app.state.recognizer = recognizer
    app.state.gallery = FaceGallery(settings)
    logger.info(
        "liveness_service_ready pad_model=%s identity_model=%s models=%s startup_ms=%d",
        settings.model_version,
        recognizer.model_version,
        ",".join(bundle.model_names),
        round((perf_counter() - started) * 1000),
    )
    yield


app = FastAPI(
    title="Ultra Independent Liveness and Face Recognition Service",
    version=f"{settings.model_version}+{settings.identity_model_version}",
    docs_url=None,
    redoc_url=None,
    openapi_url=None,
    lifespan=lifespan,
)


@app.middleware("http")
async def harden_response(request: Request, call_next):
    content_length = request.headers.get("content-length")
    if content_length:
        try:
            if int(content_length) > MAX_HTTP_BODY_BYTES:
                return JSONResponse(status_code=413, content={"detail": "request_too_large"})
        except ValueError:
            return JSONResponse(status_code=400, content={"detail": "invalid_content_length"})
    response = await call_next(request)
    response.headers["Cache-Control"] = "no-store"
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["Referrer-Policy"] = "no-referrer"
    return response


@app.get("/health")
async def health() -> dict[str, str]:
    return {
        "status": "ok",
        "service": "ultra-liveness",
        "modelVersion": settings.model_version,
        "identityModelVersion": settings.identity_model_version,
    }


@app.get("/ready")
async def ready(request: Request) -> dict[str, object]:
    gallery: FaceGallery | None = getattr(request.app.state, "gallery", None)
    stats = gallery.stats() if gallery else {"subjects": 0, "templates": 0, "version": 0}
    return {
        "ready": hasattr(request.app.state, "analyzer") and hasattr(request.app.state, "recognizer"),
        "modelVersion": settings.model_version,
        "identityModelVersion": settings.identity_model_version,
        "retainsFrames": False,
        "retainsEnrollmentImages": False,
        "gallery": stats,
        "purpose": "security_identification_only",
        "autoRegistersPoint": False,
    }


@app.get("/version")
async def version() -> dict[str, object]:
    return {
        "service": "ultra-liveness",
        "modelVersion": settings.model_version,
        "identityModelVersion": settings.identity_model_version,
        "models": ["MiniFASNetV1SE", "MiniFASNetV2", "YuNet", "SFace"],
        "license": "Apache-2.0",
        "purpose": "security_identification_only",
        "autoRegistersPoint": False,
    }


def _validate_reference(value: str, field: str) -> str:
    normalized = value.strip()
    if not SAFE_REFERENCE.fullmatch(normalized):
        raise HTTPException(status_code=422, detail=f"invalid_{field}")
    return normalized


def _validate_timestamps(raw: str, expected: int) -> list[int]:
    try:
        timestamps = [int(part.strip()) for part in raw.split(",") if part.strip()]
    except ValueError as error:
        raise HTTPException(status_code=422, detail="invalid_timestamps") from error
    if len(timestamps) != expected:
        raise HTTPException(status_code=422, detail="timestamps_count_mismatch")
    gaps = [current - previous for previous, current in zip(timestamps, timestamps[1:])]
    if any(gap <= 0 for gap in gaps):
        raise HTTPException(status_code=422, detail="timestamps_not_monotonic")
    temporal_span = timestamps[-1] - timestamps[0] if timestamps else 0
    if temporal_span < settings.min_temporal_span_ms:
        raise HTTPException(status_code=422, detail="temporal_window_too_short")
    if temporal_span > settings.max_temporal_span_ms or any(gap > settings.max_frame_gap_ms for gap in gaps):
        raise HTTPException(status_code=422, detail="temporal_window_too_long")
    return timestamps


async def _read_frames(files: list[UploadFile]) -> list[bytes]:
    if not settings.min_frames <= len(files) <= settings.max_frames:
        raise HTTPException(status_code=422, detail="invalid_frame_count")
    payloads: list[bytes] = []
    total = 0
    try:
        for upload in files:
            if upload.content_type not in {"image/jpeg", "image/jpg"}:
                raise HTTPException(status_code=415, detail="jpeg_required")
            payload = await upload.read(settings.max_frame_bytes + 1)
            if len(payload) > settings.max_frame_bytes:
                raise HTTPException(status_code=413, detail="frame_too_large")
            total += len(payload)
            if total > settings.max_total_bytes:
                raise HTTPException(status_code=413, detail="request_too_large")
            payloads.append(payload)
    finally:
        for upload in files:
            await upload.close()
    return payloads


async def _read_single_frame(upload: UploadFile) -> bytes:
    try:
        if upload.content_type not in {"image/jpeg", "image/jpg"}:
            raise HTTPException(status_code=415, detail="jpeg_required")
        payload = await upload.read(settings.max_frame_bytes + 1)
        if len(payload) > settings.max_frame_bytes:
            raise HTTPException(status_code=413, detail="frame_too_large")
        if len(payload) < 128:
            raise HTTPException(status_code=422, detail="invalid_frame")
        return payload
    finally:
        await upload.close()


def _decode_gallery_image(raw: str) -> bytes:
    if raw.startswith("data:") or len(raw) > settings.max_frame_bytes * 2:
        raise ValueError("invalid_gallery_image")
    try:
        payload = base64.b64decode(raw, validate=True)
    except (binascii.Error, ValueError) as error:
        raise ValueError("invalid_gallery_image") from error
    if len(payload) < 128 or len(payload) > settings.max_frame_bytes:
        raise ValueError("invalid_gallery_image")
    return payload


def _extract_gallery_entries(
    recognizer: SFaceRecognizer,
    entries: list[GalleryEntry],
) -> tuple[dict[str, list[object]], dict[str, object]]:
    if len(entries) > settings.identity_max_batch_subjects:
        raise HTTPException(status_code=422, detail="gallery_batch_too_large")
    extracted: dict[str, list[object]] = {}
    skipped_images = 0
    rejected: list[dict[str, str]] = []
    for entry in entries:
        subject_ref = _validate_reference(entry.subject_ref, "subject_ref")
        if len(entry.images_base64) > settings.identity_max_enrollment_images:
            raise HTTPException(status_code=422, detail="too_many_enrollment_images")
        subject_features: list[object] = []
        for raw in entry.images_base64:
            try:
                image = LivenessAnalyzer.decode_jpeg(_decode_gallery_image(raw))
                faces = recognizer.extract(image)
                if len(faces) != 1:
                    skipped_images += 1
                    continue
                subject_features.append(faces[0].embedding)
            except ValueError:
                skipped_images += 1
        if subject_features:
            extracted[subject_ref] = subject_features
        else:
            rejected.append({"subjectRef": subject_ref, "reason": "no_single_face_template"})
    return extracted, {
        "acceptedSubjects": len(extracted),
        "acceptedRefs": sorted(extracted.keys()),
        "skippedImages": skipped_images,
        "rejected": rejected,
    }


@app.get("/v1/gallery/stats")
async def gallery_stats(request: Request) -> dict[str, object]:
    gallery: FaceGallery = request.app.state.gallery
    return {
        **gallery.stats(),
        "modelVersion": settings.identity_model_version,
        "retainsImages": False,
        "containsPersonalData": False,
        "purpose": "security_identification_only",
        "autoRegistersPoint": False,
    }


@app.post("/v1/gallery/sync")
async def gallery_sync(request: Request) -> dict[str, object]:
    try:
        payload = GallerySyncRequest.model_validate(await request.json())
    except (JSONDecodeError, UnicodeDecodeError, ValidationError, TypeError) as error:
        raise HTTPException(status_code=422, detail="invalid_gallery_request") from error
    if payload.mode not in {"start", "batch", "commit", "abort", "upsert"}:
        raise HTTPException(status_code=422, detail="invalid_gallery_mode")
    gallery: FaceGallery = request.app.state.gallery
    sync_id = _validate_reference(payload.sync_id or "", "sync_id") if payload.mode in {"start", "batch", "commit", "abort"} else None
    if payload.mode == "start":
        return {**gallery.start_rebuild(sync_id or ""), "retainsEnrollmentImages": False}
    if payload.mode == "commit":
        return {**gallery.commit_rebuild(sync_id or ""), "retainsEnrollmentImages": False}
    if payload.mode == "abort":
        return {**gallery.abort_rebuild(sync_id or ""), "retainsEnrollmentImages": False}
    if not payload.entries:
        raise HTTPException(status_code=422, detail="gallery_entries_required")
    recognizer: SFaceRecognizer = request.app.state.recognizer
    try:
        extracted, counters = await asyncio.wait_for(
            asyncio.to_thread(_extract_gallery_entries, recognizer, payload.entries),
            timeout=settings.request_timeout_seconds,
        )
        if payload.mode == "batch":
            stats = gallery.stage(sync_id or "", extracted)
        else:
            for subject_ref, features in extracted.items():
                gallery.upsert(subject_ref, features)
            stats = gallery.stats()
    except asyncio.TimeoutError as error:
        raise HTTPException(status_code=504, detail="gallery_sync_timeout") from error
    except ValueError as error:
        safe = str(error)
        if safe not in {"gallery_subject_limit_exceeded", "no_valid_templates", "invalid_gallery_sync"}:
            safe = "gallery_sync_failed"
        raise HTTPException(status_code=422, detail=safe) from error
    logger.info(
        "gallery_sync_completed mode=%s accepted_subjects=%d skipped_images=%d",
        payload.mode,
        counters["acceptedSubjects"],
        counters["skippedImages"],
    )
    results = [
        {"subjectRef": subject_ref, "status": "synced"}
        for subject_ref in counters["acceptedRefs"]
    ] + [
        {"subjectRef": item["subjectRef"], "status": "no_face", "error": item["reason"]}
        for item in counters["rejected"]
    ]
    return {**stats, **counters, "results": results, "retainsEnrollmentImages": False}


@app.delete("/v1/gallery/{subject_ref}")
async def gallery_delete(subject_ref: str, request: Request) -> dict[str, object]:
    subject_ref = _validate_reference(subject_ref, "subject_ref")
    gallery: FaceGallery = request.app.state.gallery
    return {**gallery.delete(subject_ref), "deleted": True}


@app.post("/v1/face/readiness")
async def face_readiness(
    request: Request,
    camera_ref: str = Form(alias="cameraRef"),
    frame: UploadFile = File(),
) -> dict[str, object]:
    camera_ref = _validate_reference(camera_ref, "camera_ref")
    payload = await _read_single_frame(frame)
    started = perf_counter()
    try:
        image = LivenessAnalyzer.decode_jpeg(payload)
        recognizer: SFaceRecognizer = request.app.state.recognizer
        faces = await asyncio.to_thread(recognizer.detect, image)
        face_count = len(faces)
        if face_count != 1:
            reason = "no_face" if face_count == 0 else "multiple_faces"
            result = {
                "ready": False,
                "reason": reason,
                "faceCount": face_count,
                "box": None,
                "detectorConfidence": None,
                "faceRatio": None,
                "sharpness": None,
                "brightness": None,
            }
        else:
            face = faces[0]
            height, width = image.shape[:2]
            x = max(0, min(width - 1, int(face.box["x"])))
            y = max(0, min(height - 1, int(face.box["y"])))
            box_width = max(1, min(width - x, int(face.box["width"])))
            box_height = max(1, min(height - y, int(face.box["height"])))
            crop = image[y:y + box_height, x:x + box_width]
            gray = cv2.cvtColor(crop, cv2.COLOR_BGR2GRAY)
            sharpness = float(cv2.Laplacian(gray, cv2.CV_64F).var())
            brightness = float(np.mean(gray))
            face_ratio = float((box_width * box_height) / max(width * height, 1))
            if face_ratio < settings.min_face_ratio:
                reason = "face_too_small"
            elif face_ratio > settings.max_face_ratio:
                reason = "face_too_large"
            elif sharpness < settings.min_sharpness:
                reason = "low_sharpness"
            elif brightness < settings.min_brightness:
                reason = "low_brightness"
            elif brightness > settings.max_brightness:
                reason = "high_brightness"
            else:
                reason = "ready"
            result = {
                "ready": reason == "ready",
                "reason": reason,
                "faceCount": 1,
                "box": face.box,
                "detectorConfidence": round(face.detector_confidence, 6),
                "faceRatio": round(face_ratio, 6),
                "sharpness": round(sharpness, 3),
                "brightness": round(brightness, 3),
            }
    except ValueError as error:
        safe_reason = str(error) if str(error) in {"image_too_small", "invalid_jpeg"} else "invalid_frame"
        raise HTTPException(status_code=422, detail=safe_reason) from error
    except Exception as error:
        logger.exception("face_readiness_failed camera=%s", sha256(camera_ref.encode()).hexdigest()[:12])
        raise HTTPException(status_code=503, detail="analysis_unavailable") from error
    logger.info(
        "face_readiness_completed camera=%s ready=%s reason=%s faces=%d processing_ms=%d",
        sha256(camera_ref.encode()).hexdigest()[:12],
        result["ready"],
        result["reason"],
        result["faceCount"],
        round((perf_counter() - started) * 1000),
    )
    return {
        **result,
        "processingMs": round((perf_counter() - started) * 1000),
        "modelVersion": settings.identity_model_version,
        "retained": False,
        "purpose": "security_identification_only",
        "autoRegistersPoint": False,
    }


@app.post("/v1/liveness/session")
async def liveness_session(
    request: Request,
    session_id: str = Form(alias="sessionId"),
    camera_ref: str = Form(alias="cameraRef"),
    timestamps: str = Form(),
    frames: list[UploadFile] = File(),
) -> dict[str, object]:
    session_id = _validate_reference(session_id, "session_id")
    camera_ref = _validate_reference(camera_ref, "camera_ref")
    _validate_timestamps(timestamps, len(frames))
    payloads = await _read_frames(frames)
    analyzer: LivenessAnalyzer = request.app.state.analyzer
    recognizer: SFaceRecognizer = request.app.state.recognizer
    gallery: FaceGallery = request.app.state.gallery
    try:
        result = await asyncio.wait_for(
            asyncio.to_thread(analyzer.analyze, payloads, session_id, camera_ref),
            timeout=settings.request_timeout_seconds,
        )
        identity: dict[str, object] = {
            "subjectRef": None,
            "similarity": 0.0,
            "runnerUpSimilarity": None,
            "margin": None,
            "decision": "blocked_by_liveness",
            "box": None,
            "modelVersion": settings.identity_model_version,
        }
        if result["decision"] == "live" and len(result["faces"]) == 1:
            latest_image = LivenessAnalyzer.decode_jpeg(payloads[-1])
            recognition_faces = await asyncio.to_thread(recognizer.extract, latest_image)
            if len(recognition_faces) == 1:
                match = gallery.identify(recognition_faces[0].embedding)
                identity = {
                    **match.as_dict(),
                    "box": recognition_faces[0].box,
                    "modelVersion": settings.identity_model_version,
                }
            else:
                identity["decision"] = "face_count_mismatch"
        result["identity"] = identity
    except asyncio.TimeoutError as error:
        logger.warning("liveness_timeout session=%s frames=%d", sha256(session_id.encode()).hexdigest()[:12], len(payloads))
        raise HTTPException(status_code=504, detail="analysis_timeout") from error
    except ValueError as error:
        safe_reason = str(error) if str(error) in {"frame_too_small", "invalid_jpeg"} else "invalid_frame"
        raise HTTPException(status_code=422, detail=safe_reason) from error
    except Exception as error:
        logger.exception("liveness_analysis_failed session=%s", sha256(session_id.encode()).hexdigest()[:12])
        raise HTTPException(status_code=503, detail="analysis_unavailable") from error
    logger.info(
        "liveness_completed session=%s decision=%s identity=%s frames=%d faces=%d processing_ms=%s",
        sha256(session_id.encode()).hexdigest()[:12],
        result["decision"],
        result["identity"]["decision"],
        result["framesReceived"],
        len(result["faces"]),
        result["processingMs"],
    )
    return result
