"""Patchwork API: lists the open pull requests of a repository and suggests reviewers."""

import json
import sys

from .db import find_pull_requests
from .scoring import DEFAULT_REVIEWER_COUNT, suggest_reviewers


def handle_request(repo, author=None, count=DEFAULT_REVIEWER_COUNT):
    if author == None:
        author = "unknown"
    pulls = find_pull_requests(repo)
    suggestions = suggest_reviewers(pulls, author, count)
    return json.dumps({"repo": repo, "suggestions": suggestions})


if __name__ == "__main__":
    print(handle_request(sys.argv[1]))
