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

## Run it

```bash
cd api && python -m patchwork.app octo/demo
```

Add a number to change how many reviewers are suggested (3 by default):

```bash
cd api && python -m patchwork.app octo/demo 5
```

The API will receive the repository name and return the suggested reviewers.

The design notes are in the [hackathon wiki](https://github.com/oxsecurity/patchwork-hackathon-notes/wiki).

## Secrets

Patchwork reads its secrets from environment variables. Never write their values in the repository.

| Variable                | What it holds                                              |
|:------------------------|:-----------------------------------------------------------|
| `PATCHWORK_API_KEY`     | The token that reads the pull requests from the code host  |
| `PATCHWORK_WEBHOOK_URL` | The address of the daily digest webhook, with its password |
