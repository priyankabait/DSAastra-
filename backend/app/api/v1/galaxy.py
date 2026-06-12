from fastapi import APIRouter, Depends

from app.api.deps import get_current_user, get_optional_user
from app.core.database import get_db

router = APIRouter(prefix="/galaxy", tags=["galaxy"])


@router.get("")
async def get_galaxy(user: dict | None = Depends(get_optional_user)):
    db = get_db()
    topics = await db.topics.find({}).sort("order", 1).to_list(50)
    progress_map: dict = {}
    if user:
        from bson import ObjectId
        progress_list = await db.user_progress.find({"user_id": ObjectId(user["id"])}).to_list(100)
        progress_map = {p["topic_slug"]: p for p in progress_list}

    planets = []
    for i, t in enumerate(topics):
        g = t.get("galaxy", {})
        pos = g.get("position", {})
        p = progress_map.get(t["slug"], {})
        mastery = p.get("mastery_score", 0)
        completed = p.get("completion", {}).get("completed", False)
        unlocked = i == 0 or mastery > 0 or completed or (
            i > 0 and progress_map.get(topics[i - 1]["slug"], {}).get("completion", {}).get("completed")
        )
        planets.append({
            "topic_slug": t["slug"],
            "name": g.get("planet_name", t["title"]),
            "position": {
                "x": pos.get("x", (i % 5) * 3 - 6),
                "y": pos.get("y", (i // 5) * 2 - 2),
                "z": pos.get("z", -5 - (i % 3)),
            },
            "color": g.get("color", "#7C3AED"),
            "size": g.get("size", 1.0),
            "unlocked": unlocked,
            "mastery": mastery,
            "completed": completed,
        })
    return {"planets": planets}
