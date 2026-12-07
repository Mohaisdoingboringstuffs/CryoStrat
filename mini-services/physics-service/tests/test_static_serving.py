"""Service-root contract for the Flask model API.

The public website moved to the Next.js frontend, so this service no longer
serves webapp/static. These tests guard the replacement contract: the root
identifies the API, the API is reachable, and serving is cwd-independent.
"""
from pathlib import Path

import pytest

from app import MODEL_VERSION, app


@pytest.fixture
def client():
    app.config['TESTING'] = True
    with app.test_client() as client:
        yield client


def test_index_identifies_api(client):
    resp = client.get('/')
    assert resp.status_code == 200
    assert resp.mimetype == 'application/json'
    data = resp.get_json()
    assert data['status'] == 'ok'
    assert data['version'] == MODEL_VERSION
    assert data['meta'] == '/api/meta'


def test_api_meta_served(client):
    resp = client.get('/api/meta')
    assert resp.status_code == 200
    data = resp.get_json()
    assert 'version' in data
    assert 'limitations' in data
    assert 'materials' in data


def test_favicon_served(client):
    resp = client.get('/favicon.ico')
    assert resp.status_code == 200
    assert resp.mimetype in ('image/x-icon', 'image/vnd.microsoft.icon', 'image/x-ico')
    assert 100 <= len(resp.data) <= 5000


def test_serving_is_cwd_independent(client, tmp_path, monkeypatch):
    monkeypatch.chdir(tmp_path)
    for url in ('/', '/api/meta', '/favicon.ico'):
        resp = client.get(url)
        assert resp.status_code == 200, f"GET {url} failed when cwd is {tmp_path}"


def test_no_legacy_static_references():
    """The service must not rely on a webapp static bundle that no longer exists."""
    root = Path(__file__).resolve().parent.parent
    source = (root / 'app.py').read_text(encoding='utf-8')
    assert not (root / 'webapp').exists()
    assert 'static_folder=' not in source
    assert 'send_from_directory' not in source
