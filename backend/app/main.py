import shutil
import uuid
from pathlib import Path

from fastapi import FastAPI, File, Form, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from .config import get_settings
from .database import close_db, connect_db
from .repository import analytics as analytics_repo
from .repository import insert_detection, list_reports
from .schemas import AnalyticsResponse, DetectionResponse, UploadResponse
from .schemas import AuthResponse, LoginRequest, ProfileUpdateRequest, SignupRequest, UserProfile
from .services.auth_service import AuthService
from .services.detection_service import DetectionService
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas

settings = get_settings()
app = FastAPI(title=settings.app_name, version="1.0.0")
detection_service = DetectionService()
auth_service = AuthService()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_url, "http://localhost:5173", "http://127.0.0.1:5173", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.mount("/uploads", StaticFiles(directory=settings.uploads_dir), name="uploads")
app.mount("/reports", StaticFiles(directory=settings.reports_dir), name="reports")


@app.on_event("startup")
async def startup() -> None:
    await connect_db()
    sample_pdf = settings.reports_dir / "sample.pdf"
    if not sample_pdf.exists():
        pdf = canvas.Canvas(str(sample_pdf), pagesize=A4)
        pdf.setFont("Helvetica-Bold", 18)
        pdf.drawString(72, 770, "TrafficVision AI Sample Evidence Report")
        pdf.setFont("Helvetica", 11)
        pdf.drawString(72, 735, "Vehicle Type: Bike")
        pdf.drawString(72, 715, "Violation: Helmet Non Compliance")
        pdf.drawString(72, 695, "Plate Number: KA01AB1234")
        pdf.drawString(72, 675, "Confidence: 96%")
        pdf.save()


@app.on_event("shutdown")
async def shutdown() -> None:
    await close_db()


@app.get("/health")
async def health() -> dict:
    return {"status": "ok", "service": settings.app_name}


@app.post("/auth/signup", response_model=AuthResponse)
async def signup(payload: SignupRequest) -> AuthResponse:
    return AuthResponse(**auth_service.signup(payload.name, payload.email, payload.password, payload.agency))


@app.post("/auth/login", response_model=AuthResponse)
async def login(payload: LoginRequest) -> AuthResponse:
    return AuthResponse(**auth_service.login(payload.email, payload.password))


@app.put("/auth/profile", response_model=UserProfile)
async def update_profile(payload: ProfileUpdateRequest) -> UserProfile:
    return UserProfile(**auth_service.update_profile(payload.email, payload.name, payload.agency, payload.role))


@app.post("/upload", response_model=UploadResponse)
async def upload(file: UploadFile = File(...)) -> UploadResponse:
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Only image uploads are supported")
    suffix = Path(file.filename or "traffic.jpg").suffix or ".jpg"
    filename = f"{uuid.uuid4().hex}{suffix}"
    destination = settings.uploads_dir / filename
    with destination.open("wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    return UploadResponse(success=True, filename=filename, image_url=f"/uploads/{filename}")


@app.post("/detect", response_model=DetectionResponse)
async def detect(filename: str = Form(...)) -> DetectionResponse:
    image_path = settings.uploads_dir / filename
    if not image_path.exists():
        raise HTTPException(status_code=404, detail="Uploaded image not found")
    record = detection_service.analyze(image_path)
    await insert_detection(record)
    return DetectionResponse(success=True, record=record)


@app.get("/reports")
async def reports(vehicle_number: str | None = None, violation_type: str | None = None, date: str | None = None):
    return await list_reports(vehicle_number, violation_type, date)


@app.get("/analytics", response_model=AnalyticsResponse)
async def analytics() -> AnalyticsResponse:
    return AnalyticsResponse(**await analytics_repo())


@app.get("/download-report/{report_id}")
async def download_report(report_id: str) -> FileResponse:
    path = settings.reports_dir / f"{report_id}.pdf"
    if not path.exists():
        raise HTTPException(status_code=404, detail="Report not found")
    return FileResponse(path, media_type="application/pdf", filename=f"{report_id}.pdf")
