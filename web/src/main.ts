import { fetchPulls, PullRequest } from "./api";

const refreshSeconds = 30;

export function render(repo: string | null): void {
    if (!repo) {
        return;
    }
    fetchPulls(repo).then((pulls: PullRequest[]) => {
        const list = document.getElementById("pulls")
        if (list) {
            // textContent, not innerHTML: titles and logins come from GitHub users
            list.replaceChildren(...pulls.map((pull) => {
                const item = document.createElement("li")
                item.textContent = `${pull.title} (${pull.suggestions.join(", ")})`
                return item
            }))
        }
    })
}

render(new URLSearchParams(window.location.search).get("repo"));
