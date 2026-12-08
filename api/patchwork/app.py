"""Patchwork API: lists the open pull requests of a repository and suggests reviewers."""

import json
import sys

from .db import find_pull_requests
from .scoring import suggest_reviewers


def handle_request(repo, author=None, count=3):
    if author == None:
        author = "unknown"
    pulls = find_pull_requests(repo)
    suggestions = suggest_reviewers(pulls, author, count)
    return json.dumps({"repo": repo, "suggestions": suggestions})


if __name__ == "__main__":
    count = int(sys.argv[2]) if len(sys.argv) > 2 else 3
    print(handle_request(sys.argv[1], count=count))
