from pydantic import BaseModel


class GalaxyPosition(BaseModel):
    x: float
    y: float
    z: float


class ExplanationContent(BaseModel):
    what_is_it: str
    why_it_exists: str
    real_world_analogy: str
    how_it_works: str
    time_complexity: str
    space_complexity: str
    advantages: list[str]
    disadvantages: list[str]
    applications: list[str]
    interview_notes: list[str]


class VizStep(BaseModel):
    step_number: int
    title: str
    description: str
    learning_notes: list[str] = []
    state: dict = {}
    metrics: dict = {}


class VisualizationConfig(BaseModel):
    type: str
    total_steps: int = 10
    steps: list[VizStep]


class ExperimentConfig(BaseModel):
    allowed_operations: list[str]
    initial_state: dict
    constraints: dict = {}


class TopicSummary(BaseModel):
    slug: str
    title: str
    description: str
    difficulty: str
    module_slug: str
    category: str
    order: int
    xp_reward: int = 100


class TopicDetail(TopicSummary):
    prerequisites: list[str] = []
    explanation: ExplanationContent
    visualization: VisualizationConfig
    experiment: ExperimentConfig
    galaxy: dict = {}


class ModuleResponse(BaseModel):
    slug: str
    title: str
    description: str
    icon: str
    order: int
    topic_count: int = 0
    topics: list[TopicSummary] = []
