from datetime import datetime, timezone
from typing import Any

from bson import ObjectId

from app.core.database import get_db
from app.core.security import (
    create_access_token,
    create_refresh_token,
    decode_token,
    hash_password,
    verify_password,
)
from app.schemas.auth import Gamification, UserSettings


def _serialize_user(doc: dict) -> dict[str, Any]:
    return {
        "id": str(doc["_id"]),
        "email": doc["email"],
        "username": doc["username"],
        "display_name": doc.get("display_name", doc["username"]),
        "avatar_url": doc.get("avatar_url"),
        "role": doc.get("role", "student"),
        "gamification": doc.get("gamification", Gamification().model_dump()),
        "settings": doc.get("settings", UserSettings().model_dump()),
        "created_at": doc.get("created_at", datetime.now(timezone.utc)),
    }


async def register_user(email: str, username: str, password: str, display_name: str) -> dict:
    db = get_db()
    existing = await db.users.find_one({"$or": [{"email": email}, {"username": username}]})
    if existing:
        raise ValueError("Email or username already registered")

    now = datetime.now(timezone.utc)
    doc = {
        "email": email,
        "username": username,
        "display_name": display_name,
        "password_hash": hash_password(password),
        "auth_provider": "local",
        "oauth_ids": {},
        "role": "student",
        "gamification": Gamification().model_dump(),
        "settings": UserSettings().model_dump(),
        "created_at": now,
        "updated_at": now,
    }
    result = await db.users.insert_one(doc)
    doc["_id"] = result.inserted_id
    return _serialize_user(doc)


async def login_user(email: str, password: str) -> dict:
    db = get_db()
    doc = await db.users.find_one({"email": email})
    if not doc or not verify_password(password, doc.get("password_hash", "")):
        raise ValueError("Invalid credentials")
    return _serialize_user(doc)


async def get_user_by_id(user_id: str) -> dict | None:
    db = get_db()
    try:
        doc = await db.users.find_one({"_id": ObjectId(user_id)})
    except Exception:
        return None
    if not doc:
        return None
    return _serialize_user(doc)


def create_tokens(user_id: str) -> tuple[str, str]:
    return create_access_token(user_id), create_refresh_token(user_id)


async def refresh_tokens(refresh_token: str) -> tuple[str, str, dict] | None:
    payload = decode_token(refresh_token)
    if not payload or payload.get("type") != "refresh":
        return None
    user_id = payload.get("sub")
    if not user_id:
        return None
    user = await get_user_by_id(user_id)
    if not user:
        return None
    return create_access_token(user_id), create_refresh_token(user_id), user
