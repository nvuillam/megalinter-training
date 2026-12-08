import { fetchPulls, PullRequest } from "./api";

const refreshSeconds = 30;

export function render(repo: string): void {
    fetchPulls(repo).then((pulls: PullRequest[]) => {
        const list = document.getElementById("pulls")
        if (list) {
            list.replaceChildren(...pulls.map((pull) => {
                const item = document.createElement("li")
                item.textContent = `${pull.title} (${pull.suggestions.join(", ")})`
                return item
            }))
        }
    })
}

const repo = new URLSearchParams(window.location.search).get("repo");
if (repo) {
    render(repo);
}
