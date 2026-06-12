from fastapi import APIRouter

from app.api.v1 import ai, auth, challenges, galaxy, games, modules, progress, quiz, users

api_router = APIRouter()
api_router.include_router(auth.router)
api_router.include_router(users.router)
api_router.include_router(modules.router)
api_router.include_router(progress.router)
api_router.include_router(quiz.router)
api_router.include_router(galaxy.router)
api_router.include_router(ai.router)
api_router.include_router(games.router)
api_router.include_router(challenges.router)
