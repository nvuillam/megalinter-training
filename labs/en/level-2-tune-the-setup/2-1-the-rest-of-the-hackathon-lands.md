---
id: lab-2-1
title: "Lab 2.1 - The rest of the hackathon lands"
description: "A teammate opens a large pull request. Read what MegaLinter says about it, and plan the work with your agent."
level: 2
lab: 1
lang: en
depends_on:
  variables: []
  runner_options: []
  skills: [megalinter-check]
  linters: []
  reporters: [GitHubComment]
  ci: [gitHubActions]
  docs: [reporters]
  hooks: []
---

# Lab 2.1 - The rest of the hackathon lands

Level 1 covered the core of Patchwork. The rest of the team now pushes everything they built and never
merged. Your setup meets code it was not tuned for, which is when a MegaLinter setup really starts.

## The situation

Tomás opens a pull request with the work of Aiko and himself: the code host client, a cache,
Terraform and Kubernetes files, the notifications, a built bundle, a vendored chart library and a
release-notes workflow. "It works on my laptop. Can your MegaLinter setup take it from here?"

In this level, you take over that pull request: Labs 2.2 to 2.5 happen on its branch, and it merges
green at the end of Lab 2.5.

## Before you start

- Level 1 is done: `main` is protected and green

## Steps

### 1. Receive the pull request

Goal: Tomás's pull request open in your fork.

#### Do

1. Send:

    ```text title="Ask your agent"
    Open the teammates' pull request for Lab 2.1 with the course CLI:
    npx -y github:oxsecurity/megalinter-training teammate 2.1
    ```

#### Why

The course plays your teammates: the command pushes their branch to your fork and opens the pull
request, exactly as a colleague would. Your clone is not touched.

#### You should now see

A pull request "The rest of the hackathon" by Tomás in your fork, with a MegaLinter check starting.

### 2. Read the verdict

Goal: understand what MegaLinter says about code you did not write.

#### Do

1. Wait for the MegaLinter check to finish, then send:

    ```text title="Ask your agent"
    Use the megalinter-check skill on the teammates' pull request. Sort the findings
    into four groups: files we should not lint at all, settings that do not fit this
    project, real problems in the code, and security problems (secrets, vulnerable
    dependencies). Count them per group. Do not change anything.
    ```

2. Open the pull request on GitHub and read the MegaLinter comment yourself.

#### Why

Most of a first report on new code falls into those four groups, and each needs a different answer:
exclude, configure, fix, or handle as a security issue. Sorting first stops the agent from "fixing" a
minified bundle or disabling a linter that found a real secret.

#### You should now see

Four groups: the built bundle and the vendored library (exclude); spelling of the team's names and a few
rules (configure); Python, Terraform, Kubernetes and workflow problems (fix); a secret and vulnerable
packages (security).

### 3. Plan the work

Goal: a plan that maps to the next labs.

#### Do

1. Send:

    ```text title="Ask your agent"
    Check out the teammates' branch locally. We will work on it in this order: what runs
    on my machine, exclusions, configuration and fixes, then secrets and dependencies.
    Summarize the plan in three lines. Do not change anything yet.
    ```

#### Why

The order matters. Exclusions first remove the noise, so the rest of the report shows what matters. The
security problems come last because they need decisions beyond the code.

#### You should now see

Your clone on the `hackathon/the-rest-of-patchwork` branch, and a three-line plan.

## If it goes wrong

- **The command says the pull request already exists**: it was opened before, nothing to do
- **The MegaLinter check does not start on the pull request**: Actions is off in your fork, see Lab 1.2

## Check your work

```text title="Ask your agent"
Check my work on Lab 2.1 with the course CLI:
npx -y github:oxsecurity/megalinter-training check --lab 2.1
```

## Go deeper

- [Reporters](https://megalinter.io/latest/reporters/): where MegaLinter writes its results
