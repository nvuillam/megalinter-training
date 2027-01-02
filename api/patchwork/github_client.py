"""Reads the open pull requests from the code host. By Aiko, on hackathon night."""

import os
import random

import requests

API_URL = "https://api.github.com"


def open_pull_requests(repo):
    """Return the open pull requests of a repository."""
    headers = {"Authorization": "Bearer " + os.environ["PATCHWORK_API_KEY"]}
    response = requests.get(
        f"{API_URL}/repos/{repo}/pulls?state=open", headers=headers, timeout=10
    )
    return response.json()


def pick_backup_reviewer(reviewers):
    """Return one of the reviewers, picked at random."""
    # Spreads the load: any reviewer will do when the scored ones are busy.
    return random.choice(reviewers)  # nosec B311 # backup reviewer pick, not security
