from fastapi import APIRouter, Depends

from app.api.deps import get_current_user
from app.schemas.progress import (
    ExperimentProgressUpdate,
    ProgressResponse,
    VisualizationProgressUpdate,
)
from app.services.progress_service import (
    get_all_progress,
    get_or_create_progress,
    mark_explanation,
    update_experiment,
    update_visualization,
)

router = APIRouter(prefix="/progress", tags=["progress"])


@router.get("", response_model=list[ProgressResponse])
async def list_progress(module: str | None = None, user: dict = Depends(get_current_user)):
    return await get_all_progress(user["id"], module)


@router.get("/{topic_slug}", response_model=ProgressResponse)
async def get_progress(topic_slug: str, user: dict = Depends(get_current_user)):
    return await get_or_create_progress(user["id"], topic_slug)


@router.post("/{topic_slug}/explanation", response_model=ProgressResponse)
async def complete_explanation(topic_slug: str, user: dict = Depends(get_current_user)):
    return await mark_explanation(user["id"], topic_slug)


@router.post("/{topic_slug}/visualization", response_model=ProgressResponse)
async def update_viz_progress(
    topic_slug: str, body: VisualizationProgressUpdate, user: dict = Depends(get_current_user)
):
    return await update_visualization(
        user["id"], topic_slug, body.current_step, body.step_completed, body.time_spent_seconds
    )


@router.post("/{topic_slug}/experiment", response_model=ProgressResponse)
async def complete_experiment(
    topic_slug: str, body: ExperimentProgressUpdate, user: dict = Depends(get_current_user)
):
    return await update_experiment(
        user["id"], topic_slug, body.operations_count, body.duration_seconds
    )
