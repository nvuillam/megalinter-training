---
id: lab-1-5
title: "Lab 1.5 - Défi final : protégez main et livrez une fonctionnalité au vert"
description: "Rendez la vérification MegaLinter obligatoire sur main, puis livrez une petite fonctionnalité via une pull request au vert."
level: 1
lab: 5
lang: fr
depends_on:
  variables: []
  runner_options: [--native]
  skills: [megalinter-check, megalinter-fix]
  linters: []
  reporters: [GitHubComment]
  ci: [gitHubActions]
  docs: [install-github]
  hooks: []
source_rev: c882d922b28b
---

# Lab 1.5 - Défi final : protégez main et livrez une fonctionnalité au vert

Une vérification que personne n'est obligé de passer n'est qu'une suggestion. Ce lab fait de MegaLinter
un passage obligé vers `main`, puis prouve que cela fonctionne avec une vraie modification, de la demande
au merge.

## La situation

Maya demande une petite fonctionnalité : l'API doit accepter le nombre de relecteurs à suggérer, au lieu
de toujours trois. Avant de l'écrire, vous vous assurez qu'aucune modification n'arrive sur `main` sans
MegaLinter.

## Avant de commencer

- Le Lab 1.4 est terminé : `main` contient la configuration MegaLinter et est au vert

## Étapes

### 1. Rendez la vérification MegaLinter obligatoire sur main

Objectif : GitHub refuse de merger une pull request dont la vérification MegaLinter a échoué.

#### À faire

1. Dans votre fork, ouvrez **Settings**, puis **Rules**, puis **Rulesets**, et cliquez sur **New ruleset**,
   puis **New branch ruleset**.
2. Nommez-le `main`, réglez **Enforcement status** sur **Active**, et sous **Target branches** ajoutez la
   branche par défaut.
3. Cochez **Require status checks to pass**, cliquez sur **Add checks**, tapez `MegaLinter` et sélectionnez-le.
4. Cliquez sur **Create**.

#### Pourquoi

Un ruleset est la façon dont une équipe dit « cette vérification est le passage obligé ». Il s'applique de
la même façon à vous, à vos coéquipiers et à leurs agents. La vérification est retrouvée par son nom,
`MegaLinter`, qui est le nom du job dans votre workflow.

#### Vous devriez maintenant voir

**Settings**, **Rules**, **Rulesets** liste `main` comme Active.

### 2. Livrez la fonctionnalité avec votre agent

Objectif : une fonctionnalité mergée via une pull request au vert.

#### À faire

1. Envoyez :

    ```text title="Demandez à votre agent"
    Sur une nouvelle branche, faites en sorte que l'API Patchwork accepte un nombre optionnel de
    relecteurs à suggérer (3 par défaut) dans handle_request et suggest_reviewers, avec un test.
    Lancez la vérification native de MegaLinter avant de commiter, corrigez ce qu'elle signale, puis
    poussez et ouvrez une pull request. Surveillez la vérification MegaLinter avec le skill
    megalinter-check jusqu'à ce qu'elle soit au vert.
    ```

2. Quand la vérification est verte, mergez la pull request.

#### Pourquoi

C'est la boucle que vous utiliserez tous les jours : l'agent écrit, la vérification native répond en
quelques secondes, la CI confirme avec tous les linters, le ruleset garantit que rien ne saute la dernière
étape.

#### Vous devriez maintenant voir

La pull request mergée avec une vérification **MegaLinter** verte. Quand la vérification est rouge, le
bouton **Merge pull request** reste gris.

## Vous avez terminé le Niveau 1

Vous avez mis MegaLinter en place en CI et en natif avec votre agent, atteint un état de référence au vert
sans rien cacher, et fait de MegaLinter le passage obligé vers `main`.

## En cas de problème

- **`MegaLinter` n'apparaît pas dans Add checks** : GitHub ne propose que les vérifications exécutées ces
  derniers jours. Poussez n'importe quel commit sur une pull request pour la lancer, puis réessayez
- **Le bouton Merge pull request est vert alors que MegaLinter a échoué** : le ruleset n'est pas Active, ou cible
  une autre branche

## Vérifiez votre travail

```text title="Demandez à votre agent"
Vérifiez mon travail sur le Niveau 1 avec la CLI du cours :
npx -y github:oxsecurity/megalinter-training check --level 1
```

Quand tous les labs passent, réclamez votre badge **MegaLinter Setup Basics** :

```text title="Demandez à votre agent"
Donnez-moi le lien pour réclamer mon badge du Niveau 1 :
npx -y github:oxsecurity/megalinter-training claim --level 1
```

Ouvrez le lien, choisissez **Level 1** dans la liste, ajoutez l'URL de votre profil LinkedIn si vous voulez
y afficher le badge, et envoyez. L'audit répond dans l'issue en quelques minutes.

## Pour aller plus loin

- [À propos des rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets)
