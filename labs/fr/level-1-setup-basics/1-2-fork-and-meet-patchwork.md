---
id: lab-1-2
title: "Lab 1.2 - Forkez la formation et découvrez Patchwork"
description: "Forkez le cours, laissez votre agent transformer le fork en dépôt Patchwork, et voyez ce que le hackathon a laissé derrière lui."
level: 1
lab: 2
lang: fr
depends_on:
  variables: []
  runner_options: []
  skills: []
  linters: []
  reporters: []
  ci: [gitHubActions]
  docs: []
  hooks: []
source_rev: 78d816b39f41
---

# Lab 1.2 - Forkez la formation et découvrez Patchwork

Votre travail se fait dans votre propre copie publique de ce cours. Ce lab la crée, et votre agent la
transforme en dépôt Patchwork : l'application seule, telle que l'équipe du hackathon l'a laissée, encore
sans MegaLinter.

## La situation

Le code du hackathon n'a jamais été fait pour durer. Maya veut le placer dans un dépôt où toute l'équipe
peut travailler, avec des vérifications qui attrapent ce que 48 heures sans sommeil ont laissé passer.
Vous commencez avec une copie qui est à vous.

## Avant de commencer

- Le Lab 1.1 est terminé : votre agent, la CLI GitHub et le plugin MegaLinter sont installés

## Étapes

### 1. Forkez le cours

Objectif : obtenir votre propre copie du cours sur GitHub.

#### À faire

1. Ouvrez [github.com/oxsecurity/megalinter-training/fork](https://github.com/oxsecurity/megalinter-training/fork).
2. Gardez le nom `megalinter-training` et votre propre compte comme propriétaire, puis cliquez sur **Create fork**.

#### Pourquoi

Le fork est public, sous votre compte : c'est là que regarde l'audit des badges, et là que GitHub Actions
tourne gratuitement. Gardez son nom : les commandes du cours et l'audit en ont besoin.

#### Vous devriez maintenant voir

`https://github.com/<your-login>/megalinter-training`, avec « forked from oxsecurity/megalinter-training »
sous son nom.

### 2. Activez Actions dans votre fork

Objectif : permettre aux workflows de s'exécuter dans votre fork.

#### À faire

1. Dans votre fork, ouvrez l'onglet **Actions**.
2. Cliquez sur **I understand my workflows, go ahead and enable them**.

#### Pourquoi

GitHub désactive Actions dans chaque nouveau fork jusqu'à ce que son propriétaire en décide autrement, et
aucune commande ne peut le faire à votre place. MegaLinter tourne dans GitHub Actions à partir du Lab 1.3.

#### Vous devriez maintenant voir

L'onglet Actions liste des workflows au lieu de l'avertissement.

### 3. Laissez votre agent transformer le fork en Patchwork

Objectif : une branche `main` qui contient Patchwork seul, et le cours mis de côté.

#### À faire

1. Ouvrez votre agent dans le dossier où vous rangez vos projets.
2. Envoyez-lui ceci :

    ```text title="Demandez à votre agent"
    Clonez mon fork de megalinter-training (il est sous mon compte GitHub), placez-vous dedans,
    et lancez l'init du cours : npx -y github:oxsecurity/megalinter-training init
    ```

3. Si l'agent demande à lancer des commandes `git`, `gh` ou `npx`, acceptez : c'est ce dont il a besoin.

#### Pourquoi

Les fichiers du cours gêneraient : MegaLinter les analyserait, et votre configuration se mélangerait au
cours. `init` renomme la branche `main` de votre fork en `course`, crée une nouvelle `main` à partir de
l'état de départ de Patchwork, et en fait la branche par défaut. Vous n'aurez plus jamais besoin de la
branche `course`.

<details markdown="1"><summary>Sous le capot : ce que l'agent a lancé</summary>

```text title="Ce que l'agent a lancé"
gh repo clone <your-login>/megalinter-training
cd megalinter-training
npx -y github:oxsecurity/megalinter-training init
```

`init` renomme `main` en `course` via l'API GitHub, pousse la branche `practice/start-level-1` du cours
comme nouvelle `main`, la définit comme branche par défaut, et l'extrait dans votre clone.

</details>

#### Vous devriez maintenant voir

La page de votre fork affiche le README de Patchwork, avec les dossiers `api`, `web`, `scripts`, `config`
et `db`. Le menu des branches liste `main` et `course`.

### 4. Découvrez Patchwork

Objectif : savoir ce que vous allez analyser.

#### À faire

1. Demandez une visite guidée à votre agent :

    ```text title="Demandez à votre agent"
    Faites-moi une courte visite de ce dépôt : ce que fait chaque dossier, quels langages
    et types de fichiers il contient, et s'il a déjà du linting ou de la CI.
    ```

#### Pourquoi

La configuration du Lab 1.3 dépend de ce que contient le dépôt. Patchwork mélange Python, TypeScript,
shell, un Dockerfile, SQL, YAML, JSON et Markdown : un seul linter en raterait la plus grande partie, et
c'est exactement le cas que couvre MegaLinter.

#### Vous devriez maintenant voir

Un résumé qui cite au moins Python, TypeScript et shell, et qui indique qu'il n'y a encore ni linting ni CI.

## En cas de problème

- **`init` attend Actions** : vous avez sauté l'étape 2. Cliquez sur le bouton dans l'onglet Actions de
  votre fork ; `init` s'en aperçoit en moins de 15 secondes
- **« is not a fork of oxsecurity/megalinter-training »** : vous avez créé un nouveau dépôt au lieu d'un
  fork. Supprimez-le et forkez à nouveau depuis le lien de l'étape 1
- **Vous aviez déjà un fork d'une tentative précédente** : `init` indique que c'est déjà fait et met
  seulement à jour votre clone. Pour recommencer, supprimez le fork sur GitHub et forkez à nouveau

## Vérifiez votre travail

```text title="Demandez à votre agent"
Vérifiez mon travail sur le Lab 1.2 avec la CLI du cours :
npx -y github:oxsecurity/megalinter-training check --lab 1.2
```

## Pour aller plus loin

- [Forker un dépôt](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/fork-a-repo) dans la documentation GitHub
