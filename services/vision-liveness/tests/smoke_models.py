from __future__ import annotations

import json
from pathlib import Path
import sys

import cv2
import numpy as np

SERVICE_DIR = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(SERVICE_DIR))

from app.config import settings
from app.model import FaceBox, PadModelBundle
from app.recognition import FaceGallery, SFaceRecognizer


def main() -> None:
    bundle = PadModelBundle(settings)
    recognizer = SFaceRecognizer(settings)
    gallery = FaceGallery(settings)
    synthetic = np.zeros((240, 320, 3), dtype=np.uint8)
    cv2.rectangle(synthetic, (110, 70), (210, 190), (120, 150, 180), -1)
    box = FaceBox(x=110, y=70, width=100, height=120, confidence=1.0)
    scores = bundle.score(synthetic, box)
    result = {
        "models": list(bundle.model_names),
        "scoresFinite": all(np.isfinite(score.live) and np.isfinite(score.spoof) for score in scores),
        "probabilitiesInRange": all(0.0 <= score.live <= 1.0 and 0.0 <= score.spoof <= 1.0 for score in scores),
        "identityModel": recognizer.model_version,
        "identityDetectorLoaded": recognizer.detector is not None,
        "identityRecognizerLoaded": recognizer.recognizer is not None,
        "galleryEmpty": gallery.stats() == {"subjects": 0, "templates": 0, "version": 0},
    }
    if not result["scoresFinite"] or not result["probabilitiesInRange"] or not result["identityDetectorLoaded"] or not result["identityRecognizerLoaded"] or not result["galleryEmpty"]:
        raise SystemExit(json.dumps(result))
    print(json.dumps(result, sort_keys=True))


if __name__ == "__main__":
    main()
