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

## Environment variables

Secrets are not stored in the repository. Set them in the environment:

| Variable                   | Content                                                          |
|----------------------------|------------------------------------------------------------------|
| `PATCHWORK_API_KEY`        | Key sent to the code host to read the open pull requests         |
| `PATCHWORK_DIGEST_WEBHOOK` | Webhook URL of the daily digest, including its user and password |

## Run it

```bash
cd api && python -m patchwork.app octo/demo
```

Add a number to choose how many reviewers are suggested (default: 3):
`python -m patchwork.app octo/demo 5`.

The API will receive the repository name and return the suggested reviewers.

## Lint before you commit

Git hooks run MegaLinter on your machine, without Docker: on the files of each commit, then on the
whole repository on push. They fix what they can and stop the commit or the push on an error.

They need [pre-commit](https://pre-commit.com/), [uv](https://docs.astral.sh/uv/) and Node.js, plus
Git Bash on Windows. Activate them once per clone:

```shell
npx mega-linter-runner@beta --install-linters
npm install --no-save @eslint/js globals typescript@5.9.3 @typescript-eslint/parser @typescript-eslint/eslint-plugin
uv venv .venv
uv pip install -r api/requirements.txt
pre-commit install --hook-type pre-commit --hook-type pre-push
```

The design notes are in the [hackathon wiki](https://github.com/oxsecurity/patchwork-hackathon-notes/wiki).
