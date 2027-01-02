"""Text formatting helpers."""


def format_reviewers(names: list[str], empty: str = "No reviewer yet") -> str:
    """Return the reviewer names as one line of text."""
    if not names:
        return empty
    return ", ".join(names)
