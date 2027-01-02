"""Tests of the text formatting helpers."""

from patchwork.format import format_reviewers


def test_reviewers_are_separated_by_commas():
    """The names are listed on one line."""
    assert format_reviewers(["maya", "tomas"]) == "maya, tomas"


def test_no_reviewer_has_its_own_text():
    """An empty list gives a readable text."""
    assert format_reviewers([]) == "No reviewer yet"
