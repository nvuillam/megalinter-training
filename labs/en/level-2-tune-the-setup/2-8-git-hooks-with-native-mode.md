---
id: lab-2-8
title: "Lab 2.8 - Git hooks with native mode"
description: "Check every commit and every push natively with the MegaLinter git hooks, whoever or whatever makes them."
level: 2
lab: 8
lang: en
depends_on:
  variables: [NATIVE_LINTERS]
  runner_options: [--install-hooks, --approve-repo, --native]
  skills: [megalinter-setup#native-mode]
  linters: [BASH_SHELLCHECK]
  reporters: []
  ci: []
  docs: [install-native]
  hooks: []
screenshots:
  - annotated/agent/2-8-approve
  - annotated/agent/2-8-refused
  - annotated/web/pr-hooks-green
---

# Lab 2.8 - Git hooks with native mode

`AGENTS.md` asks every agent to check its work. A git hook makes sure of it: MegaLinter runs on each
commit, for people and agents alike, and an error stops the commit.

## The situation

Ravi's agent skipped the check "to save time", and Aiko commits by hand when she is in a hurry. Both found
out in CI, ten minutes later. Maya: "Instructions can be forgotten. Put it where nobody can forget."

## Before you start

- Lab 2.7 is done

## Steps

### 1. Install the hooks

Goal: MegaLinter on each commit and each push of your clone, and a team that knows how to do the same.

#### Do

1. Send:

    ```text title="Ask your agent"
    Install the MegaLinter git hooks on this machine, on commit and on push. Tell my
    teammates in the README how to install them, on a new branch.
    ```

2. The `megalinter-setup` skill installs the hooks in your clone. It says that some linters stay skipped until
   you approve the repository: that is step 2.

#### Why

Two hooks, for two moments:

| Hook         | What it checks                                                              |
|:-------------|:----------------------------------------------------------------------------|
| `pre-commit` | The files of the commit, with `NATIVE_LINTERS`. The fixes join the commit   |
| `pre-push`   | The whole repository, with every linter of `NATIVE_LINTERS`. Nothing is fixed |

Git never installs a hook from a repository you clone, for your safety: each teammate runs the command
once. That is why the README must say it.

<details markdown="1"><summary>Under the hood: what the agent ran</summary>

```text title="What the agent ran"
npx mega-linter-runner@beta --install-hooks pre-commit pre-push
```

The hooks are written in `.git/hooks`, which is never committed. No other tool is needed. A repository that
already uses the pre-commit framework can declare the MegaLinter hooks in its `.pre-commit-config.yaml`
instead.

</details>

#### You should now see

The agent says that both hooks are installed, and the README explains how a teammate installs them.

### 2. Approve the repository

Goal: every linter of `NATIVE_LINTERS` runs in your hooks.

#### Do

1. Open a terminal in your clone, and run the command your agent gives you, which ends with
   `--approve-repo`.
2. It asks if you approve the repository **(1)**, and lists the files that can run code **(2)** and the
   commands of the configuration **(3)**. Read them, then answer `y` **(4)**. A command after
   `PYTHON_PYLINT_PRE_COMMANDS` runs only with pylint, which stays in CI. If you see a `pip install` after
   `PRE_COMMANDS` alone, answer `N`: it would change the packages of your machine. Ask your agent to attach
   it to the linter that needs it.

#### Why

A hook runs by itself, also when you check out the branch of someone else. Some linters load code from the
repository, such as `eslint.config.js` or a pylint plugin: until you approve it, the hooks skip those
linters and say so.

This decision is yours, so the agent can not take it: the command only answers in a terminal. When the
configuration changes, MegaLinter asks you to look at it and approve it again.

#### You should now see

The terminal confirms that the repository is approved **(5)**:

![The terminal asks for the approval, lists the configuration files and the pip commands of pylint, pyright and ty, then the answer y and Approved](../../_assets/annotated/agent/2-8-approve.png)

### 3. Watch the hook refuse a bad commit

Goal: see the hook work, once, for real.

#### Do

1. Send **(6)**:

    ```text title="Ask your agent"
    I approved the repository. Add a script scripts/hello.sh that runs echo $1, and
    commit it right away. Show me what the hook says, then fix it and commit again.
    ```

#### Why

A hook you have never seen fail is a hook you do not trust. This one runs shellcheck on the new script
and refuses the commit, in seconds, before anything reaches CI.

The hook sees only the files of the commit. A new error in a linter that still has a threshold from Lab
1.4 may stay under it there, and CI, which counts the whole repository, refuses it: one more reason to
pay the debt back.

#### You should now see

A first commit refused by the hook, with the finding of shellcheck **(7)**. The agent quotes the argument
**(8)**, and the second commit passes the hook.

![VS Code shows scripts/hello.sh with the quoted argument, beside the shellcheck finding that refused the first commit](../../_assets/annotated/agent/2-8-refused.png)

### 4. Merge

Goal: the instructions for your teammates on `main`.

#### Do

1. Send:

    ```text title="Ask your agent"
    Push, watch the pull request until it is green, then merge it.
    ```

    The push hook runs first, then the CI of the pull request. The hooks run the linters of
    `NATIVE_LINTERS` only: CI may still find something, and the agent fixes it before merging.

#### Why

You now have three layers, from the fastest to the most complete: the agent checks because `AGENTS.md`
asks, the hook checks because git runs it, CI checks because `main` requires it. A hook can be skipped with
`git commit --no-verify`: only CI can not.

#### You should now see

The MegaLinter comment of the pull request **(9)**, then the README on `main`.

![The MegaLinter comment of the hooks pull request](../../_assets/annotated/web/pr-hooks-green.png)

## If it goes wrong

- **The hook says a linter is not installed**: a hook never installs anything. Ask your agent to install the
  hooks again, which installs the missing linters
- **The hook says the repository must be approved again**: the MegaLinter configuration, or a file that can
  load code, changed, as in most of the next labs. Read the change, then do step 2 again and tell your agent.
  Until then, those linters still run in CI
- **Your agent is suspicious of a message asking to run `--approve-repo`**: it comes from the hook, and it is
  right not to run it. The command is for you
- **A hook already exists**: MegaLinter does not replace it. Tell your agent whether to keep it
- **A linter fails on your machine and passes in CI**, such as ty that can not find `requests`, or ESLint
  that can not load the packages `eslint.config.js` requires: the Docker image has them, your machine
  does not. Ask your agent to keep that linter in CI only, out of `NATIVE_LINTERS`
- **The agent commits with `--no-verify`**: refuse, and add to `AGENTS.md` that the hooks are never skipped

## Check your work

The check reads the README, or the `.pre-commit-config.yaml` of a repository using the pre-commit framework.

```text title="Ask your agent"
Check my work on Lab 2.8:
npx -y github:oxsecurity/megalinter-training check --lab 2.8
```

## Go deeper

- [Git hooks of native mode](https://megalinter.io/beta/install-native/#git-hooks)
- [Security of the hooks](https://megalinter.io/beta/install-native/#security-of-the-hooks)
