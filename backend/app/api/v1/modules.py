from fastapi import APIRouter, Depends, HTTPException

from app.api.deps import get_current_user, get_optional_user
from app.core.database import get_db
from app.schemas.topic import ModuleResponse, TopicDetail, TopicSummary

router = APIRouter(tags=["modules"])


@router.get("/modules", response_model=list[ModuleResponse])
async def list_modules():
    db = get_db()
    modules = await db.modules.find({}).sort("order", 1).to_list(20)
    result = []
    for m in modules:
        count = await db.topics.count_documents({"module_slug": m["slug"]})
        result.append(ModuleResponse(
            slug=m["slug"],
            title=m["title"],
            description=m["description"],
            icon=m.get("icon", "📚"),
            order=m["order"],
            topic_count=count,
        ))
    return result


@router.get("/modules/{slug}", response_model=ModuleResponse)
async def get_module(slug: str):
    db = get_db()
    m = await db.modules.find_one({"slug": slug})
    if not m:
        raise HTTPException(status_code=404, detail="Module not found")
    topics = await db.topics.find({"module_slug": slug}).sort("order", 1).to_list(50)
    topic_summaries = [
        TopicSummary(
            slug=t["slug"],
            title=t["title"],
            description=t.get("description", ""),
            difficulty=t.get("difficulty", "beginner"),
            module_slug=t["module_slug"],
            category=t.get("category", ""),
            order=t.get("order", 0),
            xp_reward=t.get("xp_reward", 100),
        )
        for t in topics
    ]
    return ModuleResponse(
        slug=m["slug"],
        title=m["title"],
        description=m["description"],
        icon=m.get("icon", "📚"),
        order=m["order"],
        topic_count=len(topics),
        topics=topic_summaries,
    )


@router.get("/topics", response_model=list[TopicSummary])
async def list_topics(module: str | None = None, category: str | None = None):
    db = get_db()
    query: dict = {}
    if module:
        query["module_slug"] = module
    if category:
        query["category"] = category
    topics = await db.topics.find(query).sort("order", 1).to_list(100)
    return [
        TopicSummary(
            slug=t["slug"],
            title=t["title"],
            description=t.get("description", ""),
            difficulty=t.get("difficulty", "beginner"),
            module_slug=t["module_slug"],
            category=t.get("category", ""),
            order=t.get("order", 0),
            xp_reward=t.get("xp_reward", 100),
        )
        for t in topics
    ]


@router.get("/topics/{slug}", response_model=TopicDetail)
async def get_topic(slug: str, user: dict | None = Depends(get_optional_user)):
    db = get_db()
    t = await db.topics.find_one({"slug": slug})
    if not t:
        raise HTTPException(status_code=404, detail="Topic not found")
    return TopicDetail(
        slug=t["slug"],
        title=t["title"],
        description=t.get("description", ""),
        difficulty=t.get("difficulty", "beginner"),
        module_slug=t["module_slug"],
        category=t.get("category", ""),
        order=t.get("order", 0),
        xp_reward=t.get("xp_reward", 100),
        prerequisites=t.get("prerequisites", []),
        explanation=t["explanation"],
        visualization=t["visualization"],
        experiment=t.get("experiment", {"allowed_operations": [], "initial_state": {}}),
        galaxy=t.get("galaxy", {}),
    )
