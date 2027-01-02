"""Tests of the cache and of the code host client.

The tests run without the dependencies of the API, so stand-ins replace them.
"""

import importlib
import sys
from types import SimpleNamespace


def load(monkeypatch, module, dependency, stand_in):
    """Import a module of the API with a stand-in for one of its dependencies."""
    monkeypatch.setitem(sys.modules, dependency, stand_in)
    monkeypatch.delitem(sys.modules, module, raising=False)
    return importlib.import_module(module)


def test_rules_are_read_with_the_safe_loader(monkeypatch, tmp_path):
    """A rules file can not create Python objects."""
    stand_in = SimpleNamespace(safe_load=lambda rules: rules.read())
    cache = load(monkeypatch, "patchwork.cache", "yaml", stand_in)
    rules = tmp_path / "rules.yml"
    rules.write_text("reviewers: 2", encoding="utf-8")

    assert cache.load_rules(rules) == "reviewers: 2"
    assert cache.cache_key("octo/demo", "maya") != cache.cache_key("octo/demo", "ravi")


def test_code_host_request_has_a_timeout(monkeypatch):
    """A silent code host does not block the API, and the key is not in the code."""
    monkeypatch.setenv("PATCHWORK_API_KEY", "test-key")
    calls = []

    def get(url, **options):
        calls.append(options)
        return SimpleNamespace(json=lambda: [url])

    stand_in = SimpleNamespace(get=get)
    client = load(monkeypatch, "patchwork.github_client", "requests", stand_in)

    assert client.open_pull_requests("octo/demo")
    assert calls[0]["timeout"] == 10
    assert calls[0]["headers"] == {"Authorization": "Bearer test-key"}
    assert client.pick_backup_reviewer(["maya"]) == "maya"
