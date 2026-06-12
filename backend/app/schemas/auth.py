from datetime import datetime
from typing import Literal

from pydantic import BaseModel, EmailStr, Field


class Gamification(BaseModel):
    xp: int = 0
    level: int = 1
    coins: int = 0
    current_streak: int = 0
    longest_streak: int = 0
    last_activity_date: datetime | None = None


class UserSettings(BaseModel):
    reduced_motion: bool = False
    theme: str = "dark"
    notifications_enabled: bool = True


class UserCreate(BaseModel):
    email: EmailStr
    username: str = Field(min_length=3, max_length=32)
    password: str = Field(min_length=8)
    display_name: str = Field(min_length=1, max_length=64)


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserResponse(BaseModel):
    id: str
    email: str
    username: str
    display_name: str
    avatar_url: str | None = None
    role: str = "student"
    gamification: Gamification
    settings: UserSettings
    created_at: datetime


class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    user: UserResponse


class RefreshRequest(BaseModel):
    refresh_token: str
