# Patchwork

> **Fictional story and code.** Patchwork is the practice project of the free
> [MegaLinter training](https://oxsecurity.github.io/megalinter-training/). The company is real, the
> hackathon, the team and this code are invented. Some problems in this repository are deliberate:
> the course teaches how to set MegaLinter up to find them.

Patchwork gathers the open pull requests of all your repositories in one place and suggests who
should review each of them. It won the internal 48-hour hackathon.

## What is inside

- `api/`: the Python service that reads the pull requests and scores the reviewers
- `web/`: the TypeScript page that lists them
- `scripts/`: deployment and backup helpers
- `db/`: the database schema
- `config/`: the settings and the list of reviewers

## Configure it

Patchwork reads its secrets from environment variables. Never write them in the code or in
`config/`.

| Variable                       | Used by                          | Value                                                  |
|--------------------------------|----------------------------------|--------------------------------------------------------|
| `PATCHWORK_API_KEY`            | `api/patchwork/github_client.py` | Token used to read the open pull requests from the API |
| `PATCHWORK_DIGEST_WEBHOOK_URL` | `config/notifications.yml`       | Webhook URL of the daily digest, credentials included  |

```bash
export PATCHWORK_API_KEY="<your token>"
export PATCHWORK_DIGEST_WEBHOOK_URL="<digest webhook URL>"
```

## Run it

```bash
cd api && python -m patchwork.app octo/demo
```

The API will receive the repository name and return the suggested reviewers.

The design notes are in the [hackathon wiki](https://github.com/oxsecurity/patchwork-hackathon-notes/wiki).
