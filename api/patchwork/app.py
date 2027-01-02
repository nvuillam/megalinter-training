"""Patchwork API: lists a repository's open pull requests and suggests reviewers."""

import json
import sys

from .db import find_pull_requests
from .scoring import suggest_reviewers


def handle_request(repo, author=None, reviewers=3):
    """Return the reviewers suggested for a repository, as JSON."""
    if author is None:
        author = "unknown"
    pulls = find_pull_requests(repo)
    suggestions = suggest_reviewers(pulls, author, reviewers)
    return json.dumps({"repo": repo, "suggestions": suggestions})


if __name__ == "__main__":
    if len(sys.argv) > 2:
        print(handle_request(sys.argv[1], reviewers=int(sys.argv[2])))
    else:
        print(handle_request(sys.argv[1]))
