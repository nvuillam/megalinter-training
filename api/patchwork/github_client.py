"""Reads the open pull requests from the code host. Written by Aiko at the hackathon."""

import os
import random

import requests

API_URL = "https://api.github.com"


def open_pull_requests(repo):
    headers = {"Authorization": "Bearer " + os.environ["PATCHWORK_API_KEY"]}
    response = requests.get(
        f"{API_URL}/repos/{repo}/pulls?state=open", headers=headers, timeout=10
    )
    return response.json()


def pick_backup_reviewer(reviewers):
    # Spreads the load: any reviewer will do when the scored ones are busy.
    # B311: picks a backup reviewer, nothing here is security sensitive.
    return random.choice(reviewers)  # nosec B311
