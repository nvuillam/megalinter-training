from patchwork.scoring import suggest_reviewers


def test_author_is_never_suggested():
    pulls = [(1, "Fix login", "maya"), (2, "Add page", "tomas")]
    assert "maya" not in suggest_reviewers(pulls, "maya")


def test_at_most_three_reviewers():
    pulls = [(n, "Change", name) for n, name in enumerate(["a", "b", "c", "d", "e"])]
    assert len(suggest_reviewers(pulls, "z")) <= 3
