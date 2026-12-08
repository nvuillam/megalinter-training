from patchwork.scoring import suggest_reviewers


def test_author_is_never_suggested():
    pulls = [(1, "Fix login", "maya"), (2, "Add page", "tomas")]
    # assert is how pytest checks results; this code never runs in production
    assert "maya" not in suggest_reviewers(pulls, "maya")  # nosec B101


def test_at_most_three_reviewers():
    pulls = [(n, "Change", name) for n, name in enumerate(["a", "b", "c", "d", "e"])]
    # assert is how pytest checks results; this code never runs in production
    assert len(suggest_reviewers(pulls, "z")) <= 3  # nosec B101
