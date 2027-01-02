"""Tests of the number of reviewers suggested by the API."""

import json

from patchwork import app


def suggestions(monkeypatch, **options):
    """Return the reviewers suggested for a repository with five candidates."""
    names = ["a", "b", "c", "d", "e"]
    pulls = [(n, "Change", name) for n, name in enumerate(names)]
    monkeypatch.setattr(app, "find_pull_requests", lambda repo: pulls)
    return json.loads(app.handle_request("octo/demo", **options))["suggestions"]


def is_rejected(monkeypatch, count):
    """Tell whether the API refuses this number of reviewers."""
    try:
        suggestions(monkeypatch, reviewers=count)
    except ValueError:
        return True
    return False


def test_three_reviewers_by_default(monkeypatch):
    """Without a number, three reviewers are suggested."""
    assert len(suggestions(monkeypatch)) == 3


def test_requested_number_of_reviewers(monkeypatch):
    """The number can be lower or higher than the default."""
    assert len(suggestions(monkeypatch, reviewers=1)) == 1
    assert len(suggestions(monkeypatch, reviewers=5)) == 5


def test_number_of_reviewers_must_be_positive(monkeypatch):
    """Zero and negative numbers are refused."""
    assert is_rejected(monkeypatch, 0)
    assert is_rejected(monkeypatch, -1)
