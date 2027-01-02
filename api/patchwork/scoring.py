"""Reviewer scoring: the people who reviewed a repository most often come first."""


def suggest_reviewers(pulls: list, author: str, count: int = 3) -> list[str]:
    """Return the most frequent reviewers, without the author."""
    if count < 1:
        raise ValueError("The number of reviewers must be at least 1")
    scores: dict[str, int] = {}
    for pull in pulls:
        reviewer = pull[2]
        if reviewer != author:
            scores[reviewer] = scores.get(reviewer, 0) + 1
    return sorted(scores, key=lambda name: scores[name], reverse=True)[:count]


def review_label(count: int) -> str:
    """Return the text shown for a number of reviews."""
    return f"Reviews: {count}"
