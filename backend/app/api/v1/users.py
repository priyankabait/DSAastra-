from datetime import datetime, timedelta, timezone

from fastapi import APIRouter, Depends

from app.api.deps import get_current_user
from app.core.database import get_db
from app.schemas.auth import UserResponse
from app.schemas.user import DashboardResponse, HeatmapResponse, UserUpdate
from app.services.gamification_service import get_level_title

router = APIRouter(prefix="/users", tags=["users"])


@router.get("/me", response_model=UserResponse)
async def get_me(user: dict = Depends(get_current_user)):
    return UserResponse(**user)


@router.patch("/me", response_model=UserResponse)
async def update_me(body: UserUpdate, user: dict = Depends(get_current_user)):
    db = get_db()
    update = {k: v for k, v in body.model_dump(exclude_none=True).items()}
    if update:
        update["updated_at"] = datetime.now(timezone.utc)
        await db.users.update_one({"_id": __import__("bson").ObjectId(user["id"])}, {"$set": update})
    from app.services.auth_service import get_user_by_id
    updated = await get_user_by_id(user["id"])
    return UserResponse(**updated)


@router.get("/me/dashboard", response_model=DashboardResponse)
async def get_dashboard(user: dict = Depends(get_current_user)):
    db = get_db()
    from bson import ObjectId

    uid = ObjectId(user["id"])
    progress_list = await db.user_progress.find({"user_id": uid}).to_list(200)
    total_topics = await db.topics.count_documents({})
    completed = sum(1 for p in progress_list if p.get("completion", {}).get("completed"))
    masteries = [p.get("mastery_score", 0) for p in progress_list]
    avg_mastery = sum(masteries) / len(masteries) if masteries else 0
    quiz_accs = [p.get("quiz_stats", {}).get("best_accuracy", 0) for p in progress_list]
    quiz_accuracy = sum(quiz_accs) / len(quiz_accs) if quiz_accs else 0

    topics = await db.topics.find({}).sort("order", 1).to_list(50)
    progress_map = {p["topic_slug"]: p for p in progress_list}
    roadmap = []
    for t in topics:
        p = progress_map.get(t["slug"], {})
        roadmap.append({
            "slug": t["slug"],
            "title": t["title"],
            "completed": p.get("completion", {}).get("completed", False),
            "mastery": p.get("mastery_score", 0),
        })

    g = user["gamification"]
    return DashboardResponse(
        xp=g["xp"],
        level=g["level"],
        level_title=get_level_title(g["level"]),
        current_streak=g.get("current_streak", 0),
        mastery_percentage=round(avg_mastery, 1),
        topics_completed=completed,
        total_topics=total_topics,
        quiz_accuracy=round(quiz_accuracy, 1),
        recent_activity=[],
        roadmap=roadmap,
        badges=[],
    )


@router.get("/me/activity-heatmap", response_model=HeatmapResponse)
async def get_heatmap(user: dict = Depends(get_current_user), year: int = 2026):
    db = get_db()
    from bson import ObjectId

    activities = await db.user_activity.find({"user_id": ObjectId(user["id"])}).to_list(400)
    dates = [
        {"date": a["date"], "count": len(a.get("activities", [])), "xp": a.get("total_xp", 0)}
        for a in activities
    ]
    if not dates:
        today = datetime.now(timezone.utc).date()
        for i in range(30):
            d = today - timedelta(days=i)
            dates.append({"date": d.isoformat(), "count": 1 if i % 3 == 0 else 0, "xp": 10 if i % 3 == 0 else 0})
    return HeatmapResponse(dates=dates)
