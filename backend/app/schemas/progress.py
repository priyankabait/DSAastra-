from pydantic import BaseModel


class CompletionStatus(BaseModel):
    explanation: bool = False
    visuals: bool = False
    experiment: bool = False
    quizzy: bool = False
    completed: bool = False


class VisualizationProgressUpdate(BaseModel):
    current_step: int
    step_completed: int | None = None
    time_spent_seconds: int = 0


class ExperimentProgressUpdate(BaseModel):
    operations_count: int
    duration_seconds: int = 0


class ProgressResponse(BaseModel):
    topic_slug: str
    completion: CompletionStatus
    visualization_progress: dict
    quiz_stats: dict
    experiment_stats: dict
    problems_solved: list[str]
    mastery_score: float
    last_accessed: str | None = None


class QuizAnswer(BaseModel):
    question_id: str
    answer: str | list[str]


class QuizSubmitRequest(BaseModel):
    difficulty: str
    answers: list[QuizAnswer]
    time_seconds: int = 0


class QuizSubmitResponse(BaseModel):
    score: float
    accuracy: float
    xp_earned: int
    correct_answers: list[dict]
    mastery_delta: float
    badges_earned: list[str] = []
