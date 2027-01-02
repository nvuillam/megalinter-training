"""Tests of the access to the stored pull requests."""

import sqlite3

from patchwork import db


def test_repository_name_is_not_read_as_sql(tmp_path, monkeypatch):
    """A repository name is data, never a part of the query."""
    database = str(tmp_path / "patchwork.db")
    connection = sqlite3.connect(database)
    connection.execute("CREATE TABLE pull_requests (id, repo, title, author, state)")
    connection.execute(
        "INSERT INTO pull_requests VALUES (1, 'octo/demo', 'Fix', 'maya', 'open')"
    )
    connection.commit()
    connection.close()
    monkeypatch.setattr(db, "DATABASE", database)

    assert db.find_pull_requests("octo/demo") == [(1, "Fix", "maya")]
    assert db.find_pull_requests("' OR '1'='1") == []
