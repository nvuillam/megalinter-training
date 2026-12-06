"""Reviewer scoring: the people who reviewed a repository most often come first."""

DEFAULT_REVIEWER_COUNT = 3


def suggest_reviewers(
    pulls: list, author: str, count: int = DEFAULT_REVIEWER_COUNT
) -> list[str]:
    if count < 1:
        raise ValueError("count must be at least 1")
    scores: dict[str, int] = {}
    log.info("scoring %d pull requests", len(pulls))
    for pull in pulls:
        reviewer = pull[2]
        if reviewer != author:
            scores[reviewer] = scores.get(reviewer, 0) + 1
    return sorted(scores, key=lambda name: scores[name], reverse=True)[:count]
