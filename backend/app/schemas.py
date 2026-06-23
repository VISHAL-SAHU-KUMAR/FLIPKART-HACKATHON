from datetime import datetime
from typing import Optional

from pydantic import BaseModel, Field


class OCRResult(BaseModel):
    plate_number: str
    confidence: float


class DetectionRecord(BaseModel):
    id: str = Field(alias="_id")
    image_url: str
    annotated_image_url: str
    report_url: str
    vehicle_type: str
    violation_type: str
    plate_number: str
    confidence: float
    timestamp: datetime
    location: str = "Demo Junction"
    status: str = "Evidence Generated"

    class Config:
        populate_by_name = True


class DetectionResponse(BaseModel):
    success: bool
    record: DetectionRecord


class UploadResponse(BaseModel):
    success: bool
    filename: str
    image_url: str


class AnalyticsResponse(BaseModel):
    totals: dict
    violation_distribution: list[dict]
    daily_trends: list[dict]
    vehicle_categories: list[dict]
    top_violation_types: list[dict]
    recent_logs: list[DetectionRecord]


class ReportSearch(BaseModel):
    vehicle_number: Optional[str] = None
    violation_type: Optional[str] = None
    date: Optional[str] = None


class SignupRequest(BaseModel):
    name: str
    email: str
    password: str
    agency: str = "Traffic Enforcement"


class LoginRequest(BaseModel):
    email: str
    password: str


class UserProfile(BaseModel):
    id: str
    name: str
    email: str
    agency: str
    role: str = "Officer"


class AuthResponse(BaseModel):
    success: bool
    token: str
    user: UserProfile


class ProfileUpdateRequest(BaseModel):
    email: str
    name: str
    agency: str
    role: str = "Officer"
