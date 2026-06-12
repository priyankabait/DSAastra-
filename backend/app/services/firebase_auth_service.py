from datetime import datetime, timezone
from typing import Any

from app.core.database import get_db
from app.schemas.auth import Gamification, UserSettings
from app.services.auth_service import _serialize_user


async def get_or_create_firebase_user(decoded: dict) -> dict[str, Any]:
    db = get_db()
    uid = decoded["uid"]
    email = decoded.get("email") or f"{uid}@firebase.local"
    name = decoded.get("name") or email.split("@")[0]
    picture = decoded.get("picture")
    provider = decoded.get("firebase", {}).get("sign_in_provider", "firebase")

    doc = await db.users.find_one({"firebase_uid": uid})
    if doc:
        await db.users.update_one(
            {"firebase_uid": uid},
            {
                "$set": {
                    "display_name": name,
                    "avatar_url": picture,
                    "updated_at": datetime.now(timezone.utc),
                }
            },
        )
        doc = await db.users.find_one({"firebase_uid": uid})
        return _serialize_user(doc)

    username_base = name.replace(" ", "_").lower()[:24] or "learner"
    username = username_base
    suffix = 1
    while await db.users.find_one({"username": username}):
        username = f"{username_base}{suffix}"
        suffix += 1

    now = datetime.now(timezone.utc)
    new_doc = {
        "firebase_uid": uid,
        "email": email,
        "username": username,
        "display_name": name,
        "avatar_url": picture,
        "password_hash": None,
        "auth_provider": provider.replace(".com", ""),
        "oauth_ids": {},
        "role": "student",
        "gamification": Gamification().model_dump(),
        "settings": UserSettings().model_dump(),
        "created_at": now,
        "updated_at": now,
    }
    result = await db.users.insert_one(new_doc)
    new_doc["_id"] = result.inserted_id
    return _serialize_user(new_doc)
