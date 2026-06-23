# TrafficVision AI

Automated Traffic Violation Detection and Evidence Generation Platform built for Gridlock Hackathon 2.0 Round 2.

TrafficVision AI is a full-stack MVP that uploads traffic images, detects violations, extracts number plates, stores evidence records, shows analytics, and generates downloadable PDF reports.

## Project Architecture

```text
React Vite Frontend
  -> Upload, dashboard, analytics, reports, search
  -> Calls FastAPI REST APIs

FastAPI Backend
  -> /upload stores traffic images
  -> /detect runs AI pipeline and evidence generation
  -> /reports returns searchable violation records
  -> /analytics returns dashboard metrics and charts

AI Pipeline
  -> YOLOv8 vehicle detection
  -> License plate localization hook
  -> PaddleOCR plate text extraction
  -> OpenCV image annotation
  -> ReportLab PDF evidence report

MongoDB
  -> detections collection stores violation evidence records
```

## Folder Structure

```text
frontend/
  src/
    components/
    pages/
    api.js
backend/
  app/
    services/
    main.py
    repository.py
    schemas.py
    database.py
models/
uploads/
reports/
README.md
```

## Backend Implementation

APIs:

- `POST /auth/signup` creates an officer account in `data/users.json`.
- `POST /auth/login` validates officer login and returns a demo session token.
- `POST /upload` uploads a traffic image.
- `POST /detect` runs detection on an uploaded filename.
- `GET /reports` lists records and supports `vehicle_number`, `violation_type`, and `date` filters.
- `GET /analytics` returns totals and chart-ready data.
- `GET /health` health check.

Auth JSON datastore shape:

```json
{
  "id": "USR-1234ABCD",
  "name": "Demo Officer",
  "email": "demo@trafficvision.ai",
  "agency": "Gridlock Traffic Cell",
  "role": "Officer",
  "password_hash": "sha256_hash",
  "salt": "random_salt",
  "created_at": "2026-06-23T10:30:00"
}
```

MongoDB schema for `detections`:

```json
{
  "_id": "TV-1234ABCD",
  "image_url": "/uploads/image.jpg",
  "annotated_image_url": "/uploads/TV-1234ABCD_annotated.jpg",
  "report_url": "/reports/TV-1234ABCD.pdf",
  "vehicle_type": "Bike",
  "violation_type": "Helmet Non Compliance",
  "plate_number": "KA01AB1234",
  "confidence": 0.96,
  "timestamp": "2026-06-23T10:30:00Z",
  "location": "Gridlock Demo Junction",
  "status": "Evidence Generated"
}
```

## AI Integration

The backend attempts to load:

- `models/yolov8n.pt` for vehicle detection.
- `models/license_plate_detector.pt` for plate localization.
- PaddleOCR for registration number extraction.

If model assets or MongoDB are unavailable, `USE_DEMO_FALLBACK=true` keeps the MVP working with deterministic demo outputs:

```text
Vehicle Type: Bike
Violation: Helmet Non Compliance
Plate Number: KA01AB1234
Confidence: 96%
```

This lets judges see the complete workflow while still preserving real YOLOv8, OpenCV, and PaddleOCR integration points.

## Local Setup

Backend:

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
uvicorn app.main:app --reload --port 8000
```

Frontend:

```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```

Open `http://localhost:5173`.

## Deployment Guide

### Backend on Render

1. Create a new Render Web Service.
2. Set root directory to `backend`.
3. Use Python 3.11.
4. Build command:

```bash
pip install -r requirements.txt
```

5. Start command:

```bash
uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

6. Add environment variables:

```text
MONGODB_URI=<your MongoDB Atlas URI>
MONGODB_DB=trafficvision
FRONTEND_URL=<your Vercel frontend URL>
USE_DEMO_FALLBACK=true
YOLO_MODEL_PATH=../models/yolov8n.pt
PLATE_MODEL_PATH=../models/license_plate_detector.pt
```

### Frontend on Vercel

1. Import the repository in Vercel.
2. Set root directory to `frontend`.
3. Build command: `npm run build`.
4. Output directory: `dist`.
5. Add environment variable:

```text
VITE_API_BASE_URL=<your Render backend URL>
```

## Hackathon Demo Flow

1. Open the landing page.
2. Go to Upload.
3. Upload a traffic image.
4. Click Detect Violations.
5. Review annotated evidence and OCR output.
6. Download the generated PDF report.
7. Open Dashboard, Analytics, and Reports to show enforcement workflows.
