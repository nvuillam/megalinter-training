---
id: lab-2-1
title: "Lab 2.1 - Le reste du hackathon arrive"
description: "Un coéquipier ouvre une grosse pull request. Lisez ce que MegaLinter en dit, et planifiez le travail avec votre agent."
level: 2
lab: 1
lang: fr
depends_on:
  variables: []
  runner_options: []
  skills: [megalinter-check]
  linters: []
  reporters: [GitHubComment]
  ci: [gitHubActions]
  docs: [reporters]
  hooks: []
source_rev: 1b31cab10e1c
---

# Lab 2.1 - Le reste du hackathon arrive

Le Niveau 1 a couvert le cœur de Patchwork. Le reste de l'équipe pousse maintenant tout ce qu'elle a
construit sans jamais le merger. Votre configuration rencontre du code pour lequel elle n'a pas été
réglée : c'est là qu'une configuration MegaLinter commence vraiment.

## La situation

Tomás ouvre une pull request avec son travail et celui d'Aiko : le client de l'hébergeur de code, un
cache, des fichiers Terraform et Kubernetes, les notifications, un bundle compilé, une bibliothèque de
graphiques copiée dans le dépôt et un workflow de notes de version. « Ça marche sur mon portable. Ta
configuration MegaLinter peut prendre le relais ? »

Dans ce niveau, vous reprenez cette pull request : les labs 2.2 à 2.5 se passent sur sa branche, et elle
est mergée au vert à la fin du Lab 2.5.

## Avant de commencer

- Le Niveau 1 est terminé : `main` est protégée et au vert

## Étapes

### 1. Recevez la pull request

Objectif : la pull request de Tomás ouverte dans votre fork.

#### À faire

1. Envoyez :

    ```text title="Demandez à votre agent"
    Ouvrez la pull request des coéquipiers pour le Lab 2.1 avec la CLI du cours :
    npx -y github:oxsecurity/megalinter-training teammate 2.1
    ```

#### Pourquoi

Le cours joue le rôle de vos coéquipiers : la commande pousse leur branche dans votre fork et ouvre la
pull request, exactement comme le ferait un collègue. Votre clone n'est pas modifié.

#### Vous devriez maintenant voir

Une pull request « The rest of the hackathon » de Tomás dans votre fork, avec un check MegaLinter qui
démarre.

### 2. Lisez le verdict

Objectif : comprendre ce que MegaLinter dit d'un code que vous n'avez pas écrit.

#### À faire

1. Attendez la fin du check MegaLinter, puis envoyez :

    ```text title="Demandez à votre agent"
    Utilisez le skill megalinter-check sur la pull request des coéquipiers. Classez les
    résultats en quatre groupes : les fichiers à ne pas linter du tout, les réglages qui
    ne conviennent pas à ce projet, les vrais problèmes dans le code, et les problèmes de
    sécurité (secrets, dépendances vulnérables). Comptez-les par groupe. Ne modifiez rien.
    ```

2. Ouvrez la pull request sur GitHub et lisez vous-même le commentaire de MegaLinter.

#### Pourquoi

L'essentiel d'un premier rapport sur du nouveau code tombe dans ces quatre groupes, et chacun appelle
une réponse différente : exclure, configurer, corriger, ou traiter comme un problème de sécurité. Trier
d'abord empêche l'agent de « corriger » un bundle minifié ou de désactiver un linter qui a trouvé un vrai
secret.

#### Vous devriez maintenant voir

Quatre groupes : le bundle compilé et la bibliothèque copiée dans le dépôt (exclure) ; l'orthographe
des noms de l'équipe et quelques règles (configurer) ; des problèmes Python, Terraform, Kubernetes et de
workflow (corriger) ; un secret et des paquets vulnérables (sécurité).

### 3. Planifiez le travail

Objectif : un plan qui correspond aux labs suivants.

#### À faire

1. Envoyez :

    ```text title="Demandez à votre agent"
    Récupérez la branche des coéquipiers en local. Nous allons y travailler dans cet
    ordre : ce qui tourne sur ma machine, les exclusions, la configuration et les
    corrections, puis les secrets et les dépendances. Résumez le plan en trois lignes.
    Ne modifiez rien pour l'instant.
    ```

#### Pourquoi

L'ordre compte. Les exclusions d'abord retirent le bruit, pour que le reste du rapport montre ce qui
compte. Les problèmes de sécurité viennent en dernier, car ils demandent des décisions qui dépassent le
code.

#### Vous devriez maintenant voir

Votre clone sur la branche `hackathon/the-rest-of-patchwork`, et un plan en trois lignes.

## En cas de problème

- **La commande indique que la pull request existe déjà** : elle a été ouverte avant, rien à faire
- **Le check MegaLinter ne démarre pas sur la pull request** : Actions est désactivé dans votre fork,
  voir le Lab 1.2

## Vérifiez votre travail

```text title="Demandez à votre agent"
Vérifiez mon travail sur le Lab 2.1 avec la CLI du cours :
npx -y github:oxsecurity/megalinter-training check --lab 2.1
```

## Pour aller plus loin

- [Reporters](https://megalinter.io/latest/reporters/) : où MegaLinter écrit ses résultats
