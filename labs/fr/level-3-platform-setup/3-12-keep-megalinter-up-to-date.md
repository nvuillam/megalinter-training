---
id: lab-3-12
title: "Lab 3.12 - Gardez MegaLinter à jour"
description: "Laissez Dependabot ou Renovate proposer les mises à jour de MegaLinter, et mettez à niveau avec votre agent."
level: 3
lab: 12
lang: fr
depends_on:
  variables: [MEGALINTER_VERSION]
  runner_options: [--upgrade]
  skills: [megalinter-setup]
  linters: []
  reporters: []
  ci: [gitHubActions]
  docs: [install-version]
  hooks: [megalinter-native-incremental]
source_rev: b30c6bbb83ac
---

# Lab 3.12 - Gardez MegaLinter à jour

Les linters s'améliorent chaque semaine : nouvelles règles, moins de faux positifs, correctifs de
sécurité. Une configuration qui ne bouge jamais prend du retard sans bruit. Ce lab fait arriver les
mises à jour sous forme de pull requests, et montre comment l'agent met à niveau une configuration
quand une version majeure sort.

## La situation

Ravi a découvert que `reviewer-stats` utilisait un MegaLinter vieux de deux ans. Maya veut que chaque
dépôt reçoive les mises à jour de MegaLinter sans que personne ait besoin d'y penser.

## Avant de commencer

- Le Lab 3.11 est terminé

## Étapes

### 1. Activez les mises à jour automatiques

Objectif : une pull request chaque fois que MegaLinter (et les autres actions) sort une nouvelle version.

#### À faire

1. Envoyez :

    ```text title="Demandez à votre agent"
    Configurez Dependabot dans Patchwork pour GitHub Actions, chaque semaine, afin que l'action
    MegaLinter et les autres actions reçoivent des pull requests de mise à jour. Ouvrez une pull request.
    ```

2. Mergez-la.

#### Pourquoi

Dependabot et Renovate lisent les workflows et proposent une pull request par nouvelle version. Votre
check MegaLinter s'exécute sur cette pull request : vous voyez si la nouvelle version trouve quelque
chose de nouveau avant de merger. Dependabot ne met pas à jour le `rev` des hooks pre-commit : Renovate
le fait, ou la mise à niveau de l'étape 2.

#### Vous devriez maintenant voir

`.github/dependabot.yml` sur `main` (ou une configuration Renovate si vous la préférez).

### 2. Mettez à niveau avec l'agent

Objectif : une pull request de mise à niveau, faite par le skill.

#### À faire

1. Envoyez :

    ```text title="Demandez à votre agent"
    Utilisez le skill megalinter-setup en mode mise à niveau sur Patchwork : amenez le workflow, la
    configuration, les hooks pre-commit et les skills MegaLinter à la dernière version de ce que nous
    utilisons, en gardant nos personnalisations. Ouvrez une pull request avec MegaLinter dans son
    titre, et surveillez-la
    jusqu'à ce qu'elle soit au vert.
    ```

2. Mergez-la.

#### Pourquoi

Une version majeure peut changer les modèles, les valeurs par défaut et les noms de variables. Le mode
mise à niveau lance l'outil de mise à niveau officiel, réapplique vos personnalisations, et rafraîchit
les skills et les sous-agents, ce qu'une simple montée de version ne fait pas.

#### Vous devriez maintenant voir

Une pull request mergée qui met MegaLinter à niveau. Si rien n'avait besoin d'être mis à niveau, son diff est
petit : c'est aussi un résultat correct.

## En cas de problème

- **Dependabot ne propose rien pour MegaLinter** : Dependabot suit les tags de version, et `@beta` est
  une branche mobile qu'il ne met jamais à jour. Une fois la v11 sortie, épinglez `v11` et Dependabot
  suivra ses mises à jour

## Vérifiez votre travail

```text title="Demandez à votre agent"
Vérifiez mon travail sur le Lab 3.12 avec la CLI du cours :
npx -y github:oxsecurity/megalinter-training check --lab 3.12
```

## Pour aller plus loin

- [Choisir une version de MegaLinter](https://megalinter.io/latest/install-version/)
