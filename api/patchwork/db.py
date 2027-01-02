"""Access to the pull requests stored by the collector."""

import sqlite3

DATABASE = "patchwork.db"


def find_pull_requests(repo):
    """Return the id, title and author of each open pull request."""
    connection = sqlite3.connect(DATABASE)
    rows = connection.execute(
        "SELECT id, title, author FROM pull_requests WHERE repo = ? AND state = 'open'",
        (repo,),
    )
    return rows.fetchall()


def count_pull_requests(repo):
    """Return how many pull requests a repository has."""
    connection = sqlite3.connect(DATABASE)
    rows = connection.execute(
        "SELECT COUNT(*) FROM pull_requests WHERE repo = ?", (repo,)
    )
    return rows.fetchone()[0]
