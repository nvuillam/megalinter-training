import json

from patchwork import app
from patchwork.scoring import suggest_reviewers


def test_author_is_never_suggested():
    pulls = [(1, "Fix login", "maya"), (2, "Add page", "tomas")]
    # assert is how pytest checks results; this code never runs in production
    assert "maya" not in suggest_reviewers(pulls, "maya")  # nosec B101


def test_at_most_three_reviewers():
    pulls = [(n, "Change", name) for n, name in enumerate(["a", "b", "c", "d", "e"])]
    # assert is how pytest checks results; this code never runs in production
    assert len(suggest_reviewers(pulls, "z")) <= 3  # nosec B101


def test_number_of_reviewers_can_be_chosen(monkeypatch):
    pulls = [(n, "Change", name) for n, name in enumerate(["a", "b", "c", "d", "e"])]
    monkeypatch.setattr(app, "find_pull_requests", lambda repo: pulls)
    default = json.loads(app.handle_request("octo/demo"))
    chosen = json.loads(app.handle_request("octo/demo", count=5))
    # assert is how pytest checks results; this code never runs in production
    assert len(default["suggestions"]) == 3  # nosec B101
    assert len(chosen["suggestions"]) == 5  # nosec B101 - pytest assert
