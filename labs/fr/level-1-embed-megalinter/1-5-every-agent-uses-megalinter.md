---
id: lab-1-5
title: "Lab 1.5 - Chaque agent de l'équipe utilise MegaLinter"
description: "Dites à chaque agent de code de vérifier son propre travail avec MegaLinter, et commitez les skills MegaLinter pour toute l'équipe."
level: 1
lab: 5
lang: fr
depends_on:
  variables: []
  runner_options: []
  skills: [megalinter, megalinter-check, megalinter-fix, megalinter-setup]
  linters: []
  reporters: []
  ci: []
  docs: [install-agent-skills, agent-plugins, agentic-engineering]
  hooks: []
screenshots:
  - annotated/agent/1-5-agents
  - annotated/agent/1-5-question
  - annotated/agent/1-5-skills
source_rev: "27a4224e6396"
---

# Lab 1.5 - Chaque agent de l'équipe utilise MegaLinter

MegaLinter tourne maintenant sur votre machine et en CI, mais vous êtes le seul à le savoir. Ce lab
l'écrit là où chaque agent regarde : dans le dépôt lui-même.

## La situation

Aiko utilise Codex, Tomás utilise Copilot, Ravi utilise Cursor. Leurs agents écrivent du code qui fait
échouer MegaLinter en CI, parce que rien ne leur dit de vérifier avant : une vérification rouge, un
nouveau prompt, encore dix minutes. Maya : « Fais en sorte que le dépôt instruise les agents. »

## Avant de commencer

- Le Lab 1.4 est terminé : la configuration MegaLinter est mergée sur `main`

## Étapes

### 1. Écrivez les instructions pour les agents

Objectif : chaque agent vérifie son travail avant de dire qu'il a terminé.

#### À faire

1. Envoyez :

    ```text title="Demandez à votre agent"
    Ajoutez à AGENTS.md : vérifiez votre travail avec MegaLinter sur cette machine avant de
    dire qu'il est terminé, et ne désactivez jamais une règle sans me demander.
    ```

#### Pourquoi

La plupart des agents de code lisent `AGENTS.md` au début de chaque session. `CLAUDE.md` et `GEMINI.md` y
renvoient déjà, donc deux règles dans un seul fichier atteignent chaque agent de l'équipe :

- **Vérifier avant de dire que c'est terminé** : l'agent trouve et corrige ses propres erreurs, pendant
  qu'il sait encore pourquoi il a écrit le code
- **Ne jamais désactiver une règle sans demander** : le chemin le plus court vers une vérification au vert
  est de couper la vérification. Cette décision reste la vôtre

#### Vous devriez maintenant voir

`AGENTS.md` avec les deux nouvelles règles : vérifier avec MegaLinter **(1)**, ne jamais désactiver une
règle sans demander **(2)**. L'agent les résume **(3)**. `CLAUDE.md` renvoie toujours à `AGENTS.md`
**(4)** : rien à copier.

![VS Code montre AGENTS.md et ses deux nouvelles règles, à côté du résumé de l'agent et du renvoi de CLAUDE.md](../../_assets/annotated/agent/1-5-agents.png)

### 2. Partagez les skills avec le dépôt

Objectif : chaque agent sait utiliser MegaLinter, même sans le plugin.

#### À faire

1. Envoyez :

    ```text title="Demandez à votre agent"
    Commitez les skills MegaLinter pour chaque agent de l'équipe
    (https://megalinter.io/latest/install-agent-skills/), et ouvrez une pull request avec
    AGENTS.md. Dites-moi quand elle est au vert.
    ```

2. L'agent peut vous demander votre accord avant d'ajouter une exception, par exemple sur le fichier de
   verrouillage des skills : c'est votre deuxième règle qui s'applique **(5)**. Acceptez quand l'exception
   couvre un seul fichier ou un seul dossier, avec une raison.

    ![Claude Code demande avant d'exclure un fichier d'un linter de sécurité, avec sa raison](../../_assets/annotated/agent/1-5-question.png)

3. Quand elle est au vert, lisez le commentaire de MegaLinter et mergez la pull request, puis dites à votre
   agent :

    ```text title="Demandez à votre agent"
    J'ai mergé la pull request : revenez sur un main à jour.
    ```

#### Pourquoi

`AGENTS.md` dit quand utiliser MegaLinter, les skills disent comment. Un skill commité dans le dépôt voyage
avec lui : un coéquipier qui clone Patchwork obtient les skills de la version choisie par l'équipe. Claude
Code peut aussi activer un plugin pour un projet dans son `.claude/settings.json` commité.

#### Vous devriez maintenant voir

Les skills dans le dépôt (par exemple `.agents/skills/megalinter-check/SKILL.md`), ou le plugin activé
dans `.claude/settings.json`, et la pull request mergée. MegaLinter ne doit ni linter ni corriger ces
fichiers copiés : l'agent exclut leurs dossiers avec une raison dans `.mega-linter.yml` **(6)**, et vous
signale cette décision pour que vous la relisiez **(7)** :

![VS Code montre l'exclusion des skills commités dans .mega-linter.yml, à côté de l'explication de l'agent sur cette exception](../../_assets/annotated/agent/1-5-skills.png)

## En cas de problème

- **MegaLinter linte les skills commités** : ce sont des fichiers Markdown qui respectent les règles de
  MegaLinter ; si un linter n'est pas d'accord, excluez le dossier des skills avec une raison
- **Votre agent liste chaque skill deux fois** : vous avez le plugin et les skills commités. Les deux
  fonctionnent. Pour n'en garder qu'un, désinstallez le plugin sur votre machine : le dépôt contient
  maintenant les skills
- **L'agent écrit les règles dans `CLAUDE.md` ou `GEMINI.md`** : demandez-lui de les déplacer dans
  `AGENTS.md`, le seul fichier que chaque agent lit

## Vérifiez votre travail

```text title="Demandez à votre agent"
Vérifiez mon travail sur le Lab 1.5 avec la CLI du cours :
npx -y github:oxsecurity/megalinter-training check --lab 1.5
```

## Pour aller plus loin

- [MegaLinter pour les agents de code](https://megalinter.io/latest/agentic-engineering/)
- [Installer les skills](https://megalinter.io/latest/install-agent-skills/)
