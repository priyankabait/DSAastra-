import firebase_admin
from firebase_admin import auth as firebase_auth, credentials

from app.core.config import get_settings

settings = get_settings()
_initialized = False


def init_firebase() -> bool:
    global _initialized
    if _initialized or firebase_admin._apps:
        _initialized = True
        return True
    if not settings.FIREBASE_SERVICE_ACCOUNT_PATH:
        return False
    try:
        cred = credentials.Certificate(settings.FIREBASE_SERVICE_ACCOUNT_PATH)
        firebase_admin.initialize_app(cred)
        _initialized = True
        return True
    except Exception:
        return False


def verify_firebase_token(token: str) -> dict | None:
    if not init_firebase():
        return None
    try:
        return firebase_auth.verify_id_token(token)
    except Exception:
        return None
