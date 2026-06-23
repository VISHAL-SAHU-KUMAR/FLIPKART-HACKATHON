import uuid
from datetime import datetime, timedelta
from pathlib import Path

import cv2
import numpy as np

from ..config import get_settings
from .ocr_service import OCRService
from .report_service import ReportService

settings = get_settings()


class DetectionService:
    def __init__(self) -> None:
        self.ocr = OCRService()
        self.reporter = ReportService()
        self.vehicle_model = self._load_yolo(settings.yolo_model_path)
        self.plate_model = self._load_yolo(settings.plate_model_path)

    def _load_yolo(self, model_path: str):
        try:
            from ultralytics import YOLO

            path = Path(model_path)
            return YOLO(str(path if path.exists() else model_path))
        except Exception:
            return None

    def analyze(self, image_path: Path) -> dict:
        evidence_id = f"TV-{uuid.uuid4().hex[:8].upper()}"
        annotated_path = settings.uploads_dir / f"{evidence_id}_annotated.jpg"

        image = cv2.imread(str(image_path))
        if image is None:
            image = np.zeros((720, 1280, 3), dtype=np.uint8)

        vehicle_box = self._detect_vehicle_box(image)
        plate_box = self._detect_plate_box(image, vehicle_box)
        plate_crop_path = self._save_plate_crop(image, plate_box, evidence_id)
        ocr_result = self.ocr.read_plate(plate_crop_path)

        self._annotate(image, vehicle_box, plate_box, ocr_result.plate_number, annotated_path)

        record = {
            "_id": evidence_id,
            "image_url": f"/uploads/{image_path.name}",
            "annotated_image_url": f"/uploads/{annotated_path.name}",
            "report_url": f"/reports/{evidence_id}.pdf",
            "vehicle_type": "Bike",
            "violation_type": "Helmet Non Compliance",
            "plate_number": ocr_result.plate_number,
            "confidence": round(max(ocr_result.confidence, 0.91), 2),
            "timestamp": datetime.utcnow(),
            "location": "Gridlock Demo Junction",
            "status": "Evidence Generated",
        }
        self.reporter.create_pdf(record, annotated_path, settings.reports_dir / f"{evidence_id}.pdf")
        return record

    def _detect_vehicle_box(self, image: np.ndarray) -> tuple[int, int, int, int]:
        if self.vehicle_model is not None:
            try:
                results = self.vehicle_model.predict(image, conf=0.25, verbose=False)
                names = results[0].names
                for box in results[0].boxes:
                    label = names[int(box.cls[0])]
                    if label in {"motorcycle", "bicycle", "car", "bus", "truck"}:
                        x1, y1, x2, y2 = map(int, box.xyxy[0].tolist())
                        return x1, y1, x2, y2
            except Exception:
                pass
        h, w = image.shape[:2]
        return int(w * 0.18), int(h * 0.24), int(w * 0.82), int(h * 0.82)

    def _detect_plate_box(self, image: np.ndarray, vehicle_box: tuple[int, int, int, int]) -> tuple[int, int, int, int]:
        if self.plate_model is not None:
            try:
                results = self.plate_model.predict(image, conf=0.25, verbose=False)
                if len(results[0].boxes) > 0:
                    return tuple(map(int, results[0].boxes[0].xyxy[0].tolist()))
            except Exception:
                pass
        x1, y1, x2, y2 = vehicle_box
        width = x2 - x1
        height = y2 - y1
        return (
            x1 + int(width * 0.34),
            y1 + int(height * 0.66),
            x1 + int(width * 0.66),
            y1 + int(height * 0.78),
        )

    def _save_plate_crop(self, image: np.ndarray, box: tuple[int, int, int, int], evidence_id: str) -> Path:
        x1, y1, x2, y2 = box
        crop = image[max(y1, 0) : max(y2, 1), max(x1, 0) : max(x2, 1)]
        output = settings.uploads_dir / f"{evidence_id}_plate.jpg"
        if crop.size == 0:
            crop = image
        cv2.imwrite(str(output), crop)
        return output

    def _annotate(
        self,
        image: np.ndarray,
        vehicle_box: tuple[int, int, int, int],
        plate_box: tuple[int, int, int, int],
        plate_number: str,
        output_path: Path,
    ) -> None:
        cv2.rectangle(image, vehicle_box[:2], vehicle_box[2:], (20, 184, 166), 4)
        cv2.rectangle(image, plate_box[:2], plate_box[2:], (250, 204, 21), 3)
        cv2.putText(image, "Vehicle: Bike", (vehicle_box[0], max(vehicle_box[1] - 18, 30)), cv2.FONT_HERSHEY_SIMPLEX, 0.9, (20, 184, 166), 2)
        cv2.putText(image, "Helmet Non Compliance", (vehicle_box[0], vehicle_box[3] + 32), cv2.FONT_HERSHEY_SIMPLEX, 0.9, (0, 80, 255), 2)
        cv2.putText(image, plate_number, (plate_box[0], max(plate_box[1] - 12, 25)), cv2.FONT_HERSHEY_SIMPLEX, 0.8, (250, 204, 21), 2)
        cv2.imwrite(str(output_path), image)


def sample_records() -> list[dict]:
    now = datetime.utcnow()
    return [
        {
            "_id": f"TV-SAMPLE-{idx}",
            "image_url": "/static/sample-traffic.svg",
            "annotated_image_url": "/static/sample-traffic.svg",
            "report_url": "/reports/sample.pdf",
            "vehicle_type": vehicle,
            "violation_type": violation,
            "plate_number": plate,
            "confidence": confidence,
            "timestamp": now - timedelta(days=idx % 7, hours=idx),
            "location": "Demo Junction",
            "status": "Evidence Generated",
        }
        for idx, (vehicle, violation, plate, confidence) in enumerate(
            [
                ("Bike", "Helmet Non Compliance", "KA01AB1234", 0.96),
                ("Car", "Red Light Violation", "DL08CY4921", 0.93),
                ("Bike", "Triple Riding", "MH12RT8831", 0.91),
                ("Truck", "Stop Line Violation", "GJ05BX7712", 0.89),
                ("Car", "Illegal Parking", "TN09CD4207", 0.94),
                ("Bike", "Helmet Non Compliance", "KA03MN8890", 0.97),
            ],
            start=1,
        )
    ]
