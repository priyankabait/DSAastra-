from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.v1.router import api_router
from app.core.config import get_settings
from app.core.database import close_db, connect_db, get_db
from app.core.redis import close_redis, connect_redis
from app.seed.seed_data import seed_database

settings = get_settings()


@asynccontextmanager
async def lifespan(app: FastAPI):
    await connect_db()
    try:
        await connect_redis()
    except Exception:
        pass
    db = get_db()
    count = await db.topics.count_documents({})
    if count == 0:
        await seed_database(db)
    yield
    await close_db()
    try:
        await close_redis()
    except Exception:
        pass


app = FastAPI(
    title=settings.APP_NAME,
    description="Premium visual DSA learning platform",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(api_router, prefix=settings.API_V1_PREFIX)


@app.get("/health")
async def health():
    db_ok = False
    redis_ok = False
    try:
        db = get_db()
        await db.command("ping")
        db_ok = True
    except Exception:
        pass
    try:
        from app.core.redis import get_redis
        r = get_redis()
        if r:
            await r.ping()
            redis_ok = True
    except Exception:
        pass
    return {"status": "ok", "mongodb": "connected" if db_ok else "disconnected", "redis": "connected" if redis_ok else "disconnected"}


@app.get("/")
async def root():
    return {"name": "DSASTRA API", "version": "1.0.0", "docs": "/docs"}
