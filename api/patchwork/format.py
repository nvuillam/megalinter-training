"""Text formatting helpers for reviewer suggestions."""

import re
import textwrap


def format_reviewers(reviewers: list[str], width: int = 72) -> str:
    """Return a short sentence naming the suggested reviewers."""
    names = [re.sub(r"\s+", " ", name).strip() for name in reviewers]
    if not names:
        return "No reviewer to suggest"
    return textwrap.shorten(
        "Suggested reviewers: " + ", ".join(names), width=width, placeholder="..."
    )
