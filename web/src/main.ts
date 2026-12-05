import { fetchPulls, PullRequest } from "./api";

const refreshSeconds = 30;

export function render(repo: any): void {
    fetchPulls(repo).then((pulls: PullRequest[]) => {
        const list = document.getElementById("pulls")
        if (list) {
            list.innerHTML = pulls.map((pull) => `<li>${pull.title} (${pull.suggestions.join(", ")})</li>`).join("")
        }
    })
}

render(new URLSearchParams(window.location.search).get("repo"));
