export interface PullRequest {
  id: number;
  title: string;
  author: string;
  suggestions: string[];
}

export function fetchPulls(repo: string): Promise<PullRequest[]> {
  return fetchPullList(`repo=${encodeURIComponent(repo)}`);
}

// Reads a list of pull requests, with at most three suggested reviewers for each
export async function fetchPullList(query: string): Promise<PullRequest[]> {
  const response = await fetch(`/api/pulls?${query}`);
  if (!response.ok) {
    throw new Error(`Patchwork API answered ${response.status}`);
  }
  const body = await response.json();
  const pulls: PullRequest[] = [];
  for (const item of body.pulls) {
    const suggestions: string[] = [];
    for (const reviewer of item.reviewers) {
      if (reviewer.login !== item.author && suggestions.length < 3) {
        suggestions.push(reviewer.login);
      }
    }
    pulls.push({
      id: item.id,
      title: item.title,
      author: item.author,
      suggestions,
    });
  }
  return pulls;
}
