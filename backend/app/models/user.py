from datetime import datetime
from typing import Any

from pydantic import BaseModel, Field


class Gamification(BaseModel):
    xp: int = 0
    level: int = 1
    coins: int = 0
    current_streak: int = 0
    longest_streak: int = 0
    badges: list[str] = Field(default_factory=list)


class UserDocument(BaseModel):
    firebase_uid: str
    email: str
    display_name: str
    avatar_url: str | None = None
    gamification: Gamification = Field(default_factory=Gamification)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    def to_mongo(self) -> dict[str, Any]:
        data = self.model_dump()
        return data
