from typing import Any

from pydantic import BaseModel, Field


class TopicDocument(BaseModel):
    slug: str
    module_slug: str
    title: str
    description: str
    difficulty: str
    order: int = 0
    prerequisites: list[str] = Field(default_factory=list)
    explanation: dict[str, Any] = Field(default_factory=dict)
    visualization: dict[str, Any] = Field(default_factory=dict)
    experiment: dict[str, Any] = Field(default_factory=dict)
    galaxy: dict[str, Any] = Field(default_factory=dict)
    xp_reward: int = 100

    def to_mongo(self) -> dict[str, Any]:
        return self.model_dump()
