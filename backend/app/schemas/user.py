from datetime import datetime

from pydantic import BaseModel

from app.schemas.auth import Gamification, UserSettings


class UserUpdate(BaseModel):
    display_name: str | None = None
    avatar_url: str | None = None
    settings: UserSettings | None = None


class DashboardResponse(BaseModel):
    xp: int
    level: int
    level_title: str
    current_streak: int
    mastery_percentage: float
    topics_completed: int
    total_topics: int
    quiz_accuracy: float
    recent_activity: list[dict]
    roadmap: list[dict]
    badges: list[dict]


class ActivityDay(BaseModel):
    date: str
    count: int
    xp: int


class HeatmapResponse(BaseModel):
    dates: list[ActivityDay]
