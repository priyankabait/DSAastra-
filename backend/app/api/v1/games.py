from fastapi import APIRouter

router = APIRouter(prefix="/games", tags=["games"])

GAMES = [
    {
        "slug": "array-puzzle",
        "title": "Array Puzzle",
        "description": "Rearrange elements to solve array-based challenges",
        "icon": "array-puzzle",
        "xp_reward": 50,
    },
    {
        "slug": "sorting-race",
        "title": "Sorting Race",
        "description": "Race against time to sort arrays using the right algorithm",
        "icon": "sorting-race",
        "xp_reward": 75,
    },
    {
        "slug": "tree-builder",
        "title": "Binary Tree Builder",
        "description": "Construct valid binary trees from traversal orders",
        "icon": "tree-builder",
        "xp_reward": 100,
    },
    {
        "slug": "graph-explorer",
        "title": "Graph Explorer",
        "description": "Navigate graphs and discover shortest paths",
        "icon": "graph-explorer",
        "xp_reward": 100,
    },
    {
        "slug": "stack-challenge",
        "title": "Stack Challenge",
        "description": "Master LIFO operations under pressure",
        "icon": "stack-challenge",
        "xp_reward": 60,
    },
]


@router.get("")
async def list_games():
    return GAMES


@router.get("/{slug}")
async def get_game(slug: str):
    for g in GAMES:
        if g["slug"] == slug:
            return {**g, "rules": "Complete challenges to earn XP and badges."}
    return {"detail": "Game not found"}
