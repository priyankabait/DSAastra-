from fastapi import APIRouter, Depends

from app.api.deps import get_current_user
from app.schemas.progress import QuizSubmitRequest, QuizSubmitResponse

router = APIRouter(prefix="/quiz", tags=["quiz"])


@router.post("/{topic_slug}/submit", response_model=QuizSubmitResponse)
async def submit_quiz(
    topic_slug: str, body: QuizSubmitRequest, user: dict = Depends(get_current_user)
):
    from app.core.database import get_db
    from bson import ObjectId

    db = get_db()
    quiz = await db.quizzes.find_one({"topic_slug": topic_slug, "difficulty": body.difficulty})
    if not quiz:
        return QuizSubmitResponse(
            score=0, accuracy=0, xp_earned=0, correct_answers=[], mastery_delta=0
        )

    correct = 0
    results = []
    answer_map = {a.question_id: a.answer for a in body.answers}
    for q in quiz.get("questions", []):
        user_ans = answer_map.get(q["id"], "")
        is_correct = str(user_ans).strip().lower() == str(q["correct_answer"]).strip().lower()
        if is_correct:
            correct += 1
        results.append({"question_id": q["id"], "correct": is_correct})

    total = len(quiz.get("questions", [])) or 1
    accuracy = round(correct / total * 100, 1)
    xp = int(correct * 15 * {"easy": 1, "medium": 1.5, "hard": 2}.get(body.difficulty, 1))

    await db.user_progress.update_one(
        {"user_id": ObjectId(user["id"]), "topic_slug": topic_slug},
        {
            "$set": {"completion.quizzy": True, "quiz_stats.best_accuracy": accuracy},
            "$inc": {"quiz_stats.attempts": 1, "quiz_stats.total_xp_earned": xp},
        },
        upsert=True,
    )
    await db.users.update_one(
        {"_id": ObjectId(user["id"])},
        {"$inc": {"gamification.xp": xp}},
    )

    return QuizSubmitResponse(
        score=accuracy,
        accuracy=accuracy,
        xp_earned=xp,
        correct_answers=results,
        mastery_delta=5.0,
    )
