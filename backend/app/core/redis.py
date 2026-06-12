import redis.asyncio as aioredis

from app.core.config import get_settings

settings = get_settings()
redis_client: aioredis.Redis | None = None


async def connect_redis() -> None:
    global redis_client
    redis_client = aioredis.from_url(settings.REDIS_URL, decode_responses=True)


async def close_redis() -> None:
    global redis_client
    if redis_client:
        await redis_client.close()


def get_redis() -> aioredis.Redis | None:
    return redis_client
