# Model Assets

Place model weights here:

- `yolov8n.pt` for base vehicle detection.
- `license_plate_detector.pt` for custom number plate localization.
- Optional custom helmet model such as `helmet_detector.pt`.

The backend loads these paths from `.env`. If weights are missing, the MVP uses a deterministic demo fallback so the application remains fully demonstrable.
