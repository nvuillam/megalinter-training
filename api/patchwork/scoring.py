"""Reviewer scoring: the people who reviewed a repository most often come first."""


def suggest_reviewers(pulls: list, author: str) -> list[str]:
    scores: dict[str, int] = {}
    for pull in pulls:
        reviewer = pull[2]
        if reviewer != author:
            scores[reviewer] = scores.get(reviewer, 0) + 1
    return sorted(scores, key=lambda name: scores[name], reverse=True)[:3]


def review_label(count: int) -> str:
    return "Reviews: " + count
