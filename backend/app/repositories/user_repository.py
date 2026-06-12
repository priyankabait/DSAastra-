from motor.motor_asyncio import AsyncIOMotorDatabase


class UserRepository:
    def __init__(self, db: AsyncIOMotorDatabase):
        self._col = db.users

    async def find_by_uid(self, uid: str) -> dict | None:
        return await self._col.find_one({"firebase_uid": uid})

    async def upsert(self, uid: str, data: dict) -> None:
        await self._col.update_one({"firebase_uid": uid}, {"$set": data}, upsert=True)
