"""Tests of the reviewer scoring."""

from patchwork.scoring import review_label, suggest_reviewers


def test_author_is_never_suggested():
    """Nobody reviews their own pull request."""
    pulls = [(1, "Fix login", "maya"), (2, "Add page", "tomas")]
    assert "maya" not in suggest_reviewers(pulls, "maya")


def test_at_most_three_reviewers():
    """No more than three reviewers are suggested by default."""
    pulls = [(n, "Change", name) for n, name in enumerate(["a", "b", "c", "d", "e"])]
    assert len(suggest_reviewers(pulls, "z")) <= 3


def test_review_label_shows_the_count():
    """The label holds the number of reviews."""
    assert review_label(2) == "Reviews: 2"
