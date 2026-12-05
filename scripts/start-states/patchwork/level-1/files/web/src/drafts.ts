import { PullRequest } from "./api";

// Draft pull requests are shown in a second list, copied from fetchPulls during the hackathon night.
export async function fetchDrafts(repo: string): Promise<PullRequest[]> {
  const response = await fetch(`/api/pulls?repo=${encodeURIComponent(repo)}&draft=true`);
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
