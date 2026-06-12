from fastapi import APIRouter

router = APIRouter(prefix="/challenges", tags=["challenges"])


@router.get("")
async def list_challenges(type: str | None = None):
    return [
        {
            "id": "daily-1",
            "type": "daily",
            "title": "Daily Challenge: Two Sum Variant",
            "xp_multiplier": 1.5,
            "ends_at": "2026-05-31T23:59:59Z",
        },
        {
            "id": "weekly-1",
            "type": "weekly",
            "title": "Weekly: Graph Traversal Sprint",
            "xp_multiplier": 2.0,
            "ends_at": "2026-06-07T23:59:59Z",
        },
    ]


@router.get("/leaderboard")
async def leaderboard(limit: int = 50):
    return {
        "entries": [
            {"rank": 1, "username": "algo_wizard", "score": 9850, "level": 42},
            {"rank": 2, "username": "tree_master", "score": 8720, "level": 38},
            {"rank": 3, "username": "array_hero", "score": 7650, "level": 35},
        ]
    }
