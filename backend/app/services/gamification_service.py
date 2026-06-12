LEVEL_TITLES = {
    1: "Beginner",
    10: "Array Master",
    25: "Tree Explorer",
    50: "Algorithm Wizard",
    100: "DSA Master",
}


def get_level_title(level: int) -> str:
    title = "Beginner"
    for threshold, name in sorted(LEVEL_TITLES.items()):
        if level >= threshold:
            title = name
    return title


def xp_for_level(level: int) -> int:
    thresholds = {1: 0, 10: 2500, 25: 10000, 50: 35000, 100: 100000}
    result = 0
    for lvl, xp in sorted(thresholds.items()):
        if level >= lvl:
            result = xp
    return result


def calculate_level(xp: int) -> int:
    if xp >= 100000:
        return 100
    if xp >= 35000:
        return 50
    if xp >= 10000:
        return 25
    if xp >= 2500:
        return 10
    return max(1, xp // 250 + 1)


def calculate_mastery(
    quiz_accuracy: float,
    experiment_done: bool,
    problems_ratio: float,
    time_ratio: float,
) -> float:
    experiment_score = 100.0 if experiment_done else 0.0
    return round(
        quiz_accuracy * 0.40
        + experiment_score * 0.25
        + problems_ratio * 100 * 0.25
        + min(time_ratio, 1.0) * 100 * 0.10,
        1,
    )
