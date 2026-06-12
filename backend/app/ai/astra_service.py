"""Astra AI tutor — LLM proxy with rate limiting (OpenAI-ready)."""

from app.core.config import get_settings

settings = get_settings()


class AstraService:
    async def chat(
        self,
        message: str,
        topic_slug: str | None = None,
        step: int | None = None,
    ) -> dict:
        context = ""
        if topic_slug:
            context = f"Topic: {topic_slug}"
        if step:
            context += f", visualization step {step}"

        # V1: structured fallback when no API key configured
        if not getattr(settings, "OPENAI_API_KEY", None):
            return {
                "reply": (
                    f"I'm Astra, your DSA tutor. You asked: \"{message}\". "
                    f"{context + '. ' if context else ''}"
                    "Configure OPENAI_API_KEY for full AI responses. "
                    "Meanwhile, try the Visuals tab for step-by-step guidance."
                ),
                "model": "astra-fallback",
            }

        # Production: integrate OpenAI / LangChain here
        return {"reply": "AI integration pending.", "model": "openai"}
