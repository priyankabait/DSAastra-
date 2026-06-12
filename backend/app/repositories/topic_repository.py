from motor.motor_asyncio import AsyncIOMotorDatabase


class TopicRepository:
    def __init__(self, db: AsyncIOMotorDatabase):
        self._col = db.topics

    async def list_by_module(self, module_slug: str) -> list[dict]:
        cursor = self._col.find({"module_slug": module_slug}).sort("order", 1)
        return await cursor.to_list(length=100)

    async def get_by_slug(self, slug: str) -> dict | None:
        return await self._col.find_one({"slug": slug})
