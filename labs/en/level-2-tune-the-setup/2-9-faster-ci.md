---
id: lab-2-9
title: "Lab 2.9 - Faster CI"
description: "Lint only the changed files on pull requests, the whole repository on main, and cancel outdated runs."
level: 2
lab: 9
lang: en
depends_on:
  variables: [VALIDATE_ALL_CODEBASE, MEGALINTER_FLAVOR]
  runner_options: []
  skills: [megalinter-setup]
  linters: []
  reporters: []
  ci: [gitHubActions]
  docs: [config-variables, flavors]
  hooks: []
---

# Lab 2.9 - Faster CI

MegaLinter lints the whole repository on every run by default. That is right on `main`. On a pull
request, the changed files are what matters, and a run of a commit you already replaced is wasted.

## The situation

Patchwork's MegaLinter job now takes several minutes, because the image is large and every file is
linted on every push. The team pushes often. Maya asks for faster feedback without weakening `main`.

## Before you start

- Lab 2.8 is done

## Steps

### 1. Lint the changes on pull requests, everything on main

Goal: `VALIDATE_ALL_CODEBASE` depends on the event.

#### Do

1. Send:

    ```text title="Ask your agent"
    Change our MegaLinter workflow so that pull requests lint only the changed files and
    pushes to main lint the whole repository, and make sure runs of an outdated commit
    are cancelled. Explain what you changed. Open a pull request and watch it.
    ```

2. Merge it when green.

#### Why

`VALIDATE_ALL_CODEBASE: false` lints the files of the diff, which needs the full git history
(`fetch-depth: 0` on checkout). Linting everything on `main` catches what a diff can not see, such as a
new rule in an updated linter. A `concurrency` group with `cancel-in-progress` stops the run of a commit
you replaced.

<details markdown="1"><summary>Under the hood: what the agent changed</summary>

```yaml title="Config"
concurrency:
  group: ${{ github.ref }}-${{ github.workflow }}
  cancel-in-progress: true
# ...
          VALIDATE_ALL_CODEBASE: >-
            ${{
              github.event_name == 'push' &&
              github.ref == 'refs/heads/main'
            }}
```

</details>

#### You should now see

The pull request's MegaLinter run lists only the linters concerned by its files, and takes less time.

### 2. Consider a smaller image

Goal: know whether a flavor would be faster.

#### Do

1. Send:

    ```text title="Ask your agent"
    Look at the last MegaLinter report of main: is there a MegaLinter flavor that holds
    every linter we use? Do not change anything, just tell me which one and what we
    would gain.
    ```

#### Why

MegaLinter prints a flavor suggestion when a smaller image covers all your active linters. Patchwork
uses many languages, so the answer may be "no official flavor fits". Lab 3.6 builds a custom one.

#### You should now see

An answer naming a flavor, or saying none fits and why.

## If it goes wrong

- **The diff run lints nothing**: the checkout fetched one commit only. `fetch-depth: 0` is needed

## Check your work

```text title="Ask your agent"
Check my work on Lab 2.9 with the course CLI:
npx -y github:oxsecurity/megalinter-training check --lab 2.9
```

## Go deeper

- [Flavors](https://megalinter.io/latest/flavors/)
- [VALIDATE_ALL_CODEBASE and the other common variables](https://megalinter.io/latest/config-variables/)
