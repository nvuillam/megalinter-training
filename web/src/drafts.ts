import { PullRequest, requestPulls } from "./api";

// Draft pull requests are shown in a second list.
export function fetchDrafts(repo: string): Promise<PullRequest[]> {
  return requestPulls(`/api/pulls?repo=${encodeURIComponent(repo)}&draft=true`);
}
