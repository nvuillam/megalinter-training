export class GitLab {
  constructor(fetchImpl = globalThis.fetch, base = "https://gitlab.com") {
    this.fetch = fetchImpl;
    this.base = base;
  }

  async request(apiPath, { raw = false } = {}) {
    const response = await this.fetch(`${this.base}/api/v4${apiPath}`, { headers: { "User-Agent": "megalinter-training" } });
    if (response.status === 404 || response.status === 401 || response.status === 403) {
      return null;
    }
    if (!response.ok) {
      throw new Error(`GitLab API ${apiPath} answered ${response.status}`);
    }
    return raw ? response.text() : response.json();
  }

  project(fullPath) {
    return this.request(`/projects/${encodeURIComponent(fullPath)}`);
  }

  file(fullPath, filePath, ref) {
    return this.request(`/projects/${encodeURIComponent(fullPath)}/repository/files/${encodeURIComponent(filePath)}/raw?ref=${encodeURIComponent(ref)}`, {
      raw: true,
    });
  }

  mergeRequests(fullPath, state = "merged") {
    return this.request(`/projects/${encodeURIComponent(fullPath)}/merge_requests?state=${state}&per_page=50`);
  }

  pipelines(fullPath, query = "") {
    return this.request(`/projects/${encodeURIComponent(fullPath)}/pipelines?per_page=50${query}`);
  }

  notes(fullPath, iid) {
    return this.request(`/projects/${encodeURIComponent(fullPath)}/merge_requests/${iid}/notes?per_page=100`);
  }
}

export function parseGitLabUrl(url) {
  const match = String(url || "")
    .trim()
    .match(/^https:\/\/gitlab\.com\/([A-Za-z0-9._/-]+?)(?:\.git)?\/?$/);
  return match ? match[1] : null;
}
