"""Caches the reviewer suggestions of a repository for a few minutes."""

import hashlib
import time

import yaml

_CACHE: dict[str, tuple[float, list]] = {}


def cache_key(repo, author):
    """Return the cache key of a repository and an author."""
    return hashlib.sha256(f"{repo}:{author}".encode()).hexdigest()


def load_rules(path):
    """Read the review rules of a YAML file."""
    with open(path, encoding="utf-8") as rules:
        return yaml.safe_load(rules)


def remember(repo, author, suggestions):
    """Keep the suggestions and the time they were made."""
    _CACHE[cache_key(repo, author)] = (time.time(), suggestions)
