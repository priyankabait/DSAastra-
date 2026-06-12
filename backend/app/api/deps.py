from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

from app.core.firebase import verify_firebase_token
from app.core.security import decode_token
from app.services.auth_service import get_user_by_id
from app.services.firebase_auth_service import get_or_create_firebase_user

security = HTTPBearer(auto_error=False)


async def _resolve_user(credentials: HTTPAuthorizationCredentials | None) -> dict | None:
    if not credentials:
        return None

    token = credentials.credentials

    # Firebase ID token (preferred)
    decoded = verify_firebase_token(token)
    if decoded:
        return await get_or_create_firebase_user(decoded)

    # Legacy JWT fallback
    payload = decode_token(token)
    if payload and payload.get("type") == "access":
        return await get_user_by_id(payload["sub"])

    return None


async def get_current_user(
    credentials: HTTPAuthorizationCredentials | None = Depends(security),
) -> dict:
    user = await _resolve_user(credentials)
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Not authenticated")
    return user


async def get_optional_user(
    credentials: HTTPAuthorizationCredentials | None = Depends(security),
) -> dict | None:
    return await _resolve_user(credentials)
