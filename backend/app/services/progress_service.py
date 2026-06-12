from datetime import datetime, timezone

from bson import ObjectId

from app.core.database import get_db
from app.services.gamification_service import calculate_mastery


def _default_progress(topic_slug: str) -> dict:
    return {
        "topic_slug": topic_slug,
        "completion": {
            "explanation": False,
            "visuals": False,
            "experiment": False,
            "quizzy": False,
            "completed": False,
        },
        "visualization_progress": {
            "current_step": 1,
            "steps_completed": [],
            "time_spent_seconds": 0,
        },
        "quiz_stats": {"attempts": 0, "best_accuracy": 0, "total_xp_earned": 0},
        "experiment_stats": {"sessions": 0, "operations_count": 0},
        "problems_solved": [],
        "mastery_score": 0.0,
        "last_accessed": None,
        "completed_at": None,
    }


async def get_or_create_progress(user_id: str, topic_slug: str) -> dict:
    db = get_db()
    doc = await db.user_progress.find_one(
        {"user_id": ObjectId(user_id), "topic_slug": topic_slug}
    )
    if doc:
        return _serialize_progress(doc)
    default = _default_progress(topic_slug)
    default["user_id"] = ObjectId(user_id)
    default["last_accessed"] = datetime.now(timezone.utc)
    await db.user_progress.insert_one(default)
    return default


async def get_all_progress(user_id: str, module_slug: str | None = None) -> list[dict]:
    db = get_db()
    query: dict = {"user_id": ObjectId(user_id)}
    cursor = db.user_progress.find(query)
    results = [_serialize_progress(doc) async for doc in cursor]
    if module_slug:
        topics = await db.topics.find({"module_slug": module_slug}).to_list(100)
        slugs = {t["slug"] for t in topics}
        results = [r for r in results if r["topic_slug"] in slugs]
    return results


def _serialize_progress(doc: dict) -> dict:
    return {
        "topic_slug": doc["topic_slug"],
        "completion": doc.get("completion", _default_progress("")["completion"]),
        "visualization_progress": doc.get("visualization_progress", {}),
        "quiz_stats": doc.get("quiz_stats", {}),
        "experiment_stats": doc.get("experiment_stats", {}),
        "problems_solved": doc.get("problems_solved", []),
        "mastery_score": doc.get("mastery_score", 0.0),
        "last_accessed": doc.get("last_accessed"),
    }


async def mark_explanation(user_id: str, topic_slug: str) -> dict:
    db = get_db()
    await get_or_create_progress(user_id, topic_slug)
    await db.user_progress.update_one(
        {"user_id": ObjectId(user_id), "topic_slug": topic_slug},
        {
            "$set": {
                "completion.explanation": True,
                "last_accessed": datetime.now(timezone.utc),
            }
        },
    )
    return await get_or_create_progress(user_id, topic_slug)


async def update_visualization(
    user_id: str, topic_slug: str, current_step: int, step_completed: int | None, time_spent: int
) -> dict:
    db = get_db()
    await get_or_create_progress(user_id, topic_slug)
    update: dict = {
        "visualization_progress.current_step": current_step,
        "visualization_progress.time_spent_seconds": time_spent,
        "last_accessed": datetime.now(timezone.utc),
    }
    if step_completed is not None:
        await db.user_progress.update_one(
            {"user_id": ObjectId(user_id), "topic_slug": topic_slug},
            {"$addToSet": {"visualization_progress.steps_completed": step_completed}},
        )
    if current_step >= 10:
        update["completion.visuals"] = True
    await db.user_progress.update_one(
        {"user_id": ObjectId(user_id), "topic_slug": topic_slug}, {"$set": update}
    )
    return await get_or_create_progress(user_id, topic_slug)


async def update_experiment(
    user_id: str, topic_slug: str, operations_count: int, duration_seconds: int
) -> dict:
    db = get_db()
    await get_or_create_progress(user_id, topic_slug)
    await db.user_progress.update_one(
        {"user_id": ObjectId(user_id), "topic_slug": topic_slug},
        {
            "$set": {
                "completion.experiment": True,
                "last_accessed": datetime.now(timezone.utc),
            },
            "$inc": {
                "experiment_stats.sessions": 1,
                "experiment_stats.operations_count": operations_count,
            },
        },
    )
    progress = await get_or_create_progress(user_id, topic_slug)
    mastery = calculate_mastery(
        progress["quiz_stats"].get("best_accuracy", 0),
        True,
        len(progress["problems_solved"]) / 3,
        progress["visualization_progress"].get("time_spent_seconds", 0) / 600,
    )
    await db.user_progress.update_one(
        {"user_id": ObjectId(user_id), "topic_slug": topic_slug},
        {"$set": {"mastery_score": mastery}},
    )
    return await get_or_create_progress(user_id, topic_slug)
