from fastapi import APIRouter, HTTPException, status

from app.schemas.auth import RefreshRequest, TokenResponse, UserCreate, UserLogin, UserResponse
from app.services.auth_service import (
    create_tokens,
    login_user,
    refresh_tokens,
    register_user,
)

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/register", response_model=TokenResponse, status_code=status.HTTP_201_CREATED)
async def register(body: UserCreate):
    try:
        user = await register_user(body.email, body.username, body.password, body.display_name)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    access, refresh = create_tokens(user["id"])
    return TokenResponse(access_token=access, refresh_token=refresh, user=UserResponse(**user))


@router.post("/login", response_model=TokenResponse)
async def login(body: UserLogin):
    try:
        user = await login_user(body.email, body.password)
    except ValueError:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    access, refresh = create_tokens(user["id"])
    return TokenResponse(access_token=access, refresh_token=refresh, user=UserResponse(**user))


@router.post("/refresh", response_model=TokenResponse)
async def refresh(body: RefreshRequest):
    result = await refresh_tokens(body.refresh_token)
    if not result:
        raise HTTPException(status_code=401, detail="Invalid refresh token")
    access, refresh, user = result
    return TokenResponse(access_token=access, refresh_token=refresh, user=UserResponse(**user))


@router.post("/logout", status_code=status.HTTP_204_NO_CONTENT)
async def logout(body: RefreshRequest):
    return None
