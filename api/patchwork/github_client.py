"""Reads the open pull requests from the code host.

Written by Aiko on the hackathon night.
"""

import os
import random

import requests

API_URL = "https://api.github.com"


def _api_key():
    # The key is a secret: it comes from the environment, never from the code.
    key = os.environ.get("PATCHWORK_API_KEY")
    if not key:
        raise RuntimeError("Set the PATCHWORK_API_KEY environment variable")
    return key


def open_pull_requests(repo):
    headers = {"Authorization": "Bearer " + _api_key()}
    response = requests.get(
        f"{API_URL}/repos/{repo}/pulls?state=open", headers=headers, timeout=10
    )
    return response.json()


def pick_backup_reviewer(reviewers):
    # Spreads the load: any reviewer will do when the scored ones are busy.
    # Not a security use, so a cryptographic random generator is not needed.
    return random.choice(reviewers)  # nosec B311
