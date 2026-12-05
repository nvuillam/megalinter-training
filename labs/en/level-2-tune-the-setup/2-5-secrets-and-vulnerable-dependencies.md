---
id: lab-2-5
title: "Lab 2.5 - Secrets and vulnerable dependencies"
description: "Remove the hackathon secret, bump the vulnerable pins and justify the ignores that remain, with your agent."
level: 2
lab: 5
lang: en
depends_on:
  variables: [REPOSITORY_TRIVY_ARGUMENTS]
  runner_options: []
  skills: [megalinter-fix, megalinter-check]
  linters: [REPOSITORY_BETTERLEAKS, REPOSITORY_SECRETLINT, REPOSITORY_TRIVY, REPOSITORY_OSV_SCANNER, REPOSITORY_GRYPE]
  reporters: []
  ci: [gitHubActions]
  docs: [config-variables-security]
  hooks: []
---

# Lab 2.5 - Secrets and vulnerable dependencies

The teammates' pull request holds an API key in the code, a password in a webhook URL, and packages
with known vulnerabilities. This lab removes the secrets, upgrades the packages, and merges the pull
request green.

## The situation

Aiko pasted the code host key in `github_client.py` "just for the demo". Tomás put the webhook password
in its URL. And `PyYAML 5.3`, `Jinja2 2.10`, `lodash 4.17.15` and `axios 0.21.1` were the versions in an
old tutorial. Five scanners found them: betterleaks, secretlint, trivy, osv-scanner and grype.

## Before you start

- Lab 2.4 is done, and your clone is on the teammates' branch

## Steps

### 1. Remove the secrets

Goal: no secret left in the code.

#### Do

1. Send:

    ```text title="Ask your agent"
    Remove the two secrets MegaLinter found on this branch: read PATCHWORK_API_KEY from
    an environment variable in github_client.py, and move the webhook credentials of
    config/notifications.yml to environment variables too. Document both variables in
    the README. Commit.
    ```

#### Why

A secret in a repository is leaked as soon as it is pushed: removing it from the code stops the leak,
it does not undo it. In real life you would also **revoke the key** and create a new one, because the
old commits still hold it. This one is fake, made for the course, so there is nothing to revoke.

#### You should now see

`os.environ` in `github_client.py`, no password in `notifications.yml`, and two variables documented.

### 2. Upgrade the vulnerable packages

Goal: no dependency with a known vulnerability.

#### Do

1. Send:

    ```text title="Ask your agent"
    Upgrade the vulnerable dependencies reported by trivy, osv-scanner and grype to the
    first versions that fix them, in api/requirements.txt and in web/package.json with
    its lock file. Check the API still imports. Commit.
    ```

#### Why

Upgrading is the fix. An ignore entry is for the rare case where no fixed version exists or the
vulnerable code is provably unreachable, and then it needs a reason and ideally an expiry date.

#### You should now see

`PyYAML`, `Jinja2`, `lodash` and `axios` at recent versions, and the lock file updated.

### 3. Merge the teammates' pull request

Goal: the whole hackathon on `main`, green.

#### Do

1. Send:

    ```text title="Ask your agent"
    Push the branch and watch the MegaLinter check of the teammates' pull request with
    the megalinter-check skill. If anything is still red, handle it the way we did in
    Labs 2.3 and 2.4. Tell me when it is green.
    ```

2. Merge the pull request on GitHub.

#### Why

This is the moment Tomás asked for: his code on `main`, without lowering the bar set in Level 1. The
ruleset of Lab 1.5 would have refused anything else.

#### You should now see

Tomás's pull request merged, with a green **MegaLinter** check.

## If it goes wrong

- **A vulnerability has no fixed version yet**: ask your agent to ignore that one identifier in the
  scanner's ignore file, with a comment giving the reason and a date to look again
- **GitHub push protection blocks a push**: it found a real secret pattern. Remove the secret from the
  commit before pushing; the course key is designed never to trigger it

## Check your work

```text title="Ask your agent"
Check my work on Lab 2.5 with the course CLI:
npx -y github:oxsecurity/megalinter-training check --lab 2.5
```

## Go deeper

- [Security variables](https://megalinter.io/latest/config-variables-security/)
- [Removing sensitive data from a repository](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)
