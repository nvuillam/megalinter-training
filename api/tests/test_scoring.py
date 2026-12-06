from patchwork.scoring import suggest_reviewers


def test_author_is_never_suggested():
    pulls = [(1, "Fix login", "maya"), (2, "Add page", "tomas")]
    assert "maya" not in suggest_reviewers(pulls, "maya")


def test_at_most_three_reviewers():
    pulls = [(n, "Change", name) for n, name in enumerate(["a", "b", "c", "d", "e"])]
    assert len(suggest_reviewers(pulls, "z")) <= 3


def test_number_of_reviewers_can_be_chosen():
    pulls = [(n, "Change", name) for n, name in enumerate(["a", "b", "c", "d", "e"])]
    assert len(suggest_reviewers(pulls, "z", count=5)) == 5
    assert len(suggest_reviewers(pulls, "z", count=1)) == 1


def test_number_of_reviewers_must_be_positive():
    try:
        suggest_reviewers([], "z", count=0)
    except ValueError:
        return
    raise AssertionError("count=0 should be rejected")
