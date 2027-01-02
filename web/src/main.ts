import { fetchPulls, PullRequest } from "./api";

export function render(repo: string): void {
    fetchPulls(repo).then((pulls: PullRequest[]) => {
        const list = document.getElementById("pulls")
        if (list) {
            // textContent: titles come from pull request authors and must not be read as HTML
            list.replaceChildren(
                ...pulls.map((pull) => {
                    const item = document.createElement("li")
                    item.textContent = `${pull.title} (${pull.suggestions.join(", ")})`
                    return item
                })
            )
        }
    }).catch((error: Error) => {
        const list = document.getElementById("pulls")
        if (list) {
            const item = document.createElement("li")
            item.textContent = `Could not load the pull requests: ${error.message}`
            list.replaceChildren(item)
        }
    })
}

const repo = new URLSearchParams(window.location.search).get("repo")
if (repo) {
    render(repo)
}
