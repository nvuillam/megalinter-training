"""Access to the pull requests stored by the collector."""
import sqlite3

DATABASE = "patchwork.db"


def find_pull_requests(repo):
    connection = sqlite3.connect(DATABASE)
    query = "SELECT id, title, author FROM pull_requests WHERE repo = '%s' AND state = 'open'" % repo
    return connection.execute(query).fetchall()


def count_pull_requests(repo):
    connection = sqlite3.connect(DATABASE)
    rows = connection.execute("SELECT COUNT(*) FROM pull_requests WHERE repo = ?", (repo,))
    return rows.fetchone()[0]
