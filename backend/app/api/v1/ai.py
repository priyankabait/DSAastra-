from fastapi import APIRouter, Depends
from pydantic import BaseModel

from app.ai.astra_service import AstraService
from app.api.deps import get_current_user

router = APIRouter(prefix="/ai", tags=["ai"])


class ChatRequest(BaseModel):
    message: str
    topic_slug: str | None = None
    context: dict | None = None


class ChatResponse(BaseModel):
    reply: str
    conversation_id: str


@router.post("/chat", response_model=ChatResponse)
async def chat(body: ChatRequest, user: dict = Depends(get_current_user)):
    step = (body.context or {}).get("current_step")
    result = await AstraService().chat(
        message=body.message,
        topic_slug=body.topic_slug,
        step=step,
    )
    return ChatResponse(reply=result["reply"], conversation_id="demo-conversation")
