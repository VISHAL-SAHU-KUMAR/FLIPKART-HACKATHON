import hashlib
import json
import secrets
import uuid
from datetime import datetime
from pathlib import Path

from fastapi import HTTPException

from ..config import get_settings

settings = get_settings()
DATA_DIR = settings.project_root / "data"
USERS_FILE = DATA_DIR / "users.json"


class AuthService:
    def __init__(self) -> None:
        DATA_DIR.mkdir(parents=True, exist_ok=True)
        if not USERS_FILE.exists():
            USERS_FILE.write_text("[]", encoding="utf-8")

    def signup(self, name: str, email: str, password: str, agency: str) -> dict:
        email = email.strip().lower()
        if len(password) < 6:
            raise HTTPException(status_code=400, detail="Password must be at least 6 characters")

        users = self._read_users()
        if any(user["email"] == email for user in users):
            raise HTTPException(status_code=409, detail="Account already exists")

        salt = secrets.token_hex(16)
        user = {
            "id": f"USR-{uuid.uuid4().hex[:8].upper()}",
            "name": name.strip(),
            "email": email,
            "agency": agency.strip() or "Traffic Enforcement",
            "role": "Officer",
            "password_hash": self._hash_password(password, salt),
            "salt": salt,
            "created_at": datetime.utcnow().isoformat(),
        }
        users.append(user)
        self._write_users(users)
        return self._auth_payload(user)

    def login(self, email: str, password: str) -> dict:
        email = email.strip().lower()
        users = self._read_users()
        user = next((item for item in users if item["email"] == email), None)
        if user is None or user["password_hash"] != self._hash_password(password, user["salt"]):
            raise HTTPException(status_code=401, detail="Invalid email or password")
        return self._auth_payload(user)

    def update_profile(self, email: str, name: str, agency: str, role: str) -> dict:
        users = self._read_users()
        email = email.strip().lower()
        user = next((item for item in users if item["email"] == email), None)
        if user is None:
            raise HTTPException(status_code=404, detail="User not found")

        user["name"] = name.strip() or user["name"]
        user["agency"] = agency.strip() or user["agency"]
        user["role"] = role.strip() or "Officer"
        user["updated_at"] = datetime.utcnow().isoformat()
        self._write_users(users)
        return {
            "id": user["id"],
            "name": user["name"],
            "email": user["email"],
            "agency": user["agency"],
            "role": user.get("role", "Officer"),
        }

    def _auth_payload(self, user: dict) -> dict:
        return {
            "success": True,
            "token": secrets.token_urlsafe(32),
            "user": {
                "id": user["id"],
                "name": user["name"],
                "email": user["email"],
                "agency": user["agency"],
                "role": user.get("role", "Officer"),
            },
        }

    def _hash_password(self, password: str, salt: str) -> str:
        return hashlib.sha256(f"{salt}:{password}".encode("utf-8")).hexdigest()

    def _read_users(self) -> list[dict]:
        try:
            return json.loads(USERS_FILE.read_text(encoding="utf-8"))
        except json.JSONDecodeError:
            return []

    def _write_users(self, users: list[dict]) -> None:
        USERS_FILE.write_text(json.dumps(users, indent=2), encoding="utf-8")
