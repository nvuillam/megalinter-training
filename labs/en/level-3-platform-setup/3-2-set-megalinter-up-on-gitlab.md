---
id: lab-3-2
title: "Lab 3.2 - The CLI team is on GitLab: set MegaLinter up there"
description: "Bring the Patchwork command-line client to GitLab.com and let your agent set MegaLinter up in GitLab CI."
level: 3
lab: 2
lang: en
depends_on:
  variables: [EXTENDS, MEGALINTER_VERSION]
  runner_options: [--install, --setup-ci]
  skills: [megalinter-setup]
  linters: []
  reporters: []
  ci: [gitLabCI]
  docs: [install-gitlab]
  hooks: []
---

# Lab 3.2 - The CLI team is on GitLab: set MegaLinter up there

MegaLinter is not tied to GitHub. Kwame's team keeps the Patchwork command-line client on GitLab, and
the same setup, the same shared configuration and the same agent skills work there.

## The situation

Kwame's office has used GitLab for years and will not move. "Same rules as Patchwork, please, we do not
want two standards." This lab brings `patchwork-cli` to GitLab.com with MegaLinter in its pipeline.

## Before you start

- Lab 3.1 is done
- A free account on [gitlab.com](https://gitlab.com/users/sign_up). New accounts must verify their
  identity before pipelines can run on GitLab's shared runners: do it now in your GitLab profile
- GitLab.com free includes 400 compute minutes a month. This level needs about six pipelines

## Steps

### 1. Give your agent access to GitLab

Goal: your agent can create projects and merge requests on GitLab.com.

#### Do

1. Send:

    ```text title="Ask your agent"
    Install the GitLab CLI (glab) and help me sign it in to gitlab.com.
    ```

2. Finish the sign-in in your browser when asked.

#### You should now see

`glab auth status` reports that you are logged in to gitlab.com.

### 2. Create the project

Goal: `megalinter-training-cli` on GitLab.com, with the CLI code.

#### Do

1. Send:

    ```text title="Ask your agent"
    In a new folder next to my Patchwork clone, write the CLI project with the course
    CLI: npx -y github:oxsecurity/megalinter-training scaffold cli megalinter-training-cli
    Then create a public GitLab.com project named megalinter-training-cli under my account
    and push the folder to it.
    ```

#### You should now see

`https://gitlab.com/<you>/megalinter-training-cli`, public, with `bin/`, `lib/` and the README.

### 3. Set MegaLinter up in GitLab CI

Goal: a pipeline running MegaLinter, extending the shared configuration.

#### Do

1. Send:

    ```text title="Ask your agent"
    In megalinter-training-cli, use the megalinter-setup skill to set MegaLinter up in
    GitLab CI only (no native mode for this project), with the beta version. Make its
    .mega-linter.yml extend our shared mega-linter-base.yml. Commit to a new branch, push,
    and open a merge request. Tell me the pipeline result, without fixing anything.
    ```

#### Why

The installer writes a `.gitlab-ci.yml` that runs the MegaLinter Docker image in a job. The shared
configuration is read over HTTPS, so a GitLab project can extend a file hosted on GitHub.

<details markdown="1"><summary>Under the hood: what the agent ran</summary>

```text title="What the agent ran"
npx mega-linter-runner@beta --install --no-prompt --flavor javascript --setup-ci gitLabCI \
  --setup-default-branch main --release beta
glab mr create --fill
```

</details>

#### You should now see

A merge request with a failed `megalinter` job: the CLI has findings, which Lab 3.3 fixes.

## If it goes wrong

- **The pipeline is stuck in "pending" or fails at once**: your account's identity is not verified, so
  shared runners refuse it. Verify it in your GitLab profile, then retry the pipeline
- **The agent picks a flavor that lacks a linter you need**: ask it to compare the flavor with the
  languages of the project

## Check your work

Give the course your GitLab project URL:

```text title="Ask your agent"
Check my work on Lab 3.2 with the course CLI:
npx -y github:oxsecurity/megalinter-training check --lab 3.2 --gitlab https://gitlab.com/<you>/megalinter-training-cli
```

## Go deeper

- [Install in GitLab CI](https://megalinter.io/latest/install-gitlab/)
