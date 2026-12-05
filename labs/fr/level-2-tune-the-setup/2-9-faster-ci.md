---
id: lab-2-9
title: "Lab 2.9 - Une CI plus rapide"
description: "N'analysez que les fichiers modifiés sur les pull requests, tout le dépôt sur main, et annulez les exécutions dépassées."
level: 2
lab: 9
lang: fr
depends_on:
  variables: [VALIDATE_ALL_CODEBASE, MEGALINTER_FLAVOR]
  runner_options: []
  skills: [megalinter-setup]
  linters: []
  reporters: []
  ci: [gitHubActions]
  docs: [config-variables, flavors]
  hooks: []
source_rev: 52fcfc5428f9
---

# Lab 2.9 - Une CI plus rapide

Par défaut, MegaLinter analyse tout le dépôt à chaque exécution. C'est ce qu'il faut sur `main`. Sur
une pull request, ce qui compte, ce sont les fichiers modifiés, et l'exécution d'un commit que vous avez
déjà remplacé est du temps perdu.

## La situation

Le job MegaLinter de Patchwork prend maintenant plusieurs minutes, parce que l'image est grosse et que
chaque fichier est analysé à chaque push. L'équipe pousse souvent. Maya demande un retour plus rapide,
sans affaiblir `main`.

## Avant de commencer

- Le Lab 2.8 est terminé

## Étapes

### 1. Analysez les modifications sur les pull requests, tout sur main

Objectif : `VALIDATE_ALL_CODEBASE` dépend de l'événement.

#### À faire

1. Envoyez :

    ```text title="Demandez à votre agent"
    Modifiez notre workflow MegaLinter pour que les pull requests n'analysent que les
    fichiers modifiés et que les pushs sur main analysent tout le dépôt, et assurez-vous
    que les exécutions d'un commit dépassé sont annulées. Expliquez ce que vous avez
    modifié. Ouvrez une pull request et surveillez-la.
    ```

2. Mergez-la quand elle est au vert.

#### Pourquoi

`VALIDATE_ALL_CODEBASE: false` analyse les fichiers du diff, ce qui demande tout l'historique git
(`fetch-depth: 0` sur le checkout). Tout analyser sur `main` attrape ce qu'un diff ne peut pas voir,
comme une nouvelle règle dans un linter mis à jour. Un groupe `concurrency` avec `cancel-in-progress`
arrête l'exécution d'un commit que vous avez remplacé.

<details markdown="1"><summary>Sous le capot : ce que l'agent a modifié</summary>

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

#### Vous devriez maintenant voir

L'exécution MegaLinter de la pull request ne liste que les linters concernés par ses fichiers, et prend
moins de temps.

### 2. Envisagez une image plus petite

Objectif : savoir si une flavor serait plus rapide.

#### À faire

1. Envoyez :

    ```text title="Demandez à votre agent"
    Regardez le dernier rapport MegaLinter de main : existe-t-il une flavor MegaLinter qui
    contient tous les linters que nous utilisons ? Ne modifiez rien, dites-moi seulement
    laquelle et ce que nous y gagnerions.
    ```

#### Pourquoi

MegaLinter affiche une suggestion de flavor quand une image plus petite couvre tous vos linters actifs.
Patchwork utilise beaucoup de langages, la réponse peut donc être "aucune flavor officielle ne
convient". Le Lab 3.6 en construit une sur mesure.

#### Vous devriez maintenant voir

Une réponse qui nomme une flavor, ou qui dit qu'aucune ne convient et pourquoi.

## En cas de problème

- **L'exécution sur le diff n'analyse rien** : le checkout n'a récupéré qu'un seul commit. Il faut
  `fetch-depth: 0`

## Vérifiez votre travail

```text title="Demandez à votre agent"
Vérifiez mon travail sur le Lab 2.9 avec la CLI du cours :
npx -y github:oxsecurity/megalinter-training check --lab 2.9
```

## Pour aller plus loin

- [Flavors](https://megalinter.io/latest/flavors/)
- [VALIDATE_ALL_CODEBASE et les autres variables communes](https://megalinter.io/latest/config-variables/)
