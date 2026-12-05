---
id: lab-3-2
title: "Lab 3.2 - L'équipe de la CLI est sur GitLab : installez-y MegaLinter"
description: "Amenez le client en ligne de commande de Patchwork sur GitLab.com et laissez votre agent installer MegaLinter dans GitLab CI."
level: 3
lab: 2
lang: fr
depends_on:
  variables: [EXTENDS, MEGALINTER_VERSION]
  runner_options: [--install, --setup-ci]
  skills: [megalinter-setup]
  linters: []
  reporters: []
  ci: [gitLabCI]
  docs: [install-gitlab]
  hooks: []
source_rev: 5cd290dd632d
---

# Lab 3.2 - L'équipe de la CLI est sur GitLab : installez-y MegaLinter

MegaLinter n'est pas lié à GitHub. L'équipe de Kwame maintient le client en ligne de commande de
Patchwork sur GitLab, et la même installation, la même configuration partagée et les mêmes skills
d'agent y fonctionnent.

## La situation

Le bureau de Kwame utilise GitLab depuis des années et ne changera pas. « Les mêmes règles que
Patchwork, s'il vous plaît, nous ne voulons pas deux standards. » Ce lab amène `patchwork-cli` sur
GitLab.com avec MegaLinter dans son pipeline.

## Avant de commencer

- Le Lab 3.1 est terminé
- Un compte gratuit sur [gitlab.com](https://gitlab.com/users/sign_up). Les nouveaux comptes doivent
  vérifier leur identité avant que des pipelines puissent tourner sur les runners partagés de GitLab :
  faites-le maintenant dans votre profil GitLab
- L'offre gratuite de GitLab.com inclut 400 minutes de calcul par mois. Ce niveau demande environ six
  pipelines

## Étapes

### 1. Donnez à votre agent l'accès à GitLab

Objectif : votre agent peut créer des projets et des merge requests sur GitLab.com.

#### À faire

1. Envoyez :

    ```text title="Demandez à votre agent"
    Installez la CLI GitLab (glab) et aidez-moi à la connecter à gitlab.com.
    ```

2. Terminez la connexion dans votre navigateur quand on vous le demande.

#### Vous devriez maintenant voir

`glab auth status` indique que vous êtes connecté à gitlab.com.

### 2. Créez le projet

Objectif : `megalinter-training-cli` sur GitLab.com, avec le code de la CLI.

#### À faire

1. Envoyez :

    ```text title="Demandez à votre agent"
    Dans un nouveau dossier à côté de mon clone de Patchwork, écrivez le projet CLI avec la CLI
    du cours : npx -y github:oxsecurity/megalinter-training scaffold cli megalinter-training-cli
    Puis créez un projet GitLab.com public nommé megalinter-training-cli sous mon compte
    et poussez-y le dossier.
    ```

#### Vous devriez maintenant voir

`https://gitlab.com/<you>/megalinter-training-cli`, public, avec `bin/`, `lib/` et le README.

### 3. Installez MegaLinter dans GitLab CI

Objectif : un pipeline qui lance MegaLinter et étend la configuration partagée.

#### À faire

1. Envoyez :

    ```text title="Demandez à votre agent"
    Dans megalinter-training-cli, utilisez le skill megalinter-setup pour installer MegaLinter
    dans GitLab CI uniquement (pas de mode natif pour ce projet), avec la version beta. Faites
    étendre à son .mega-linter.yml notre mega-linter-base.yml partagé. Commitez sur une nouvelle
    branche, poussez, et ouvrez une merge request. Donnez-moi le résultat du pipeline, sans rien corriger.
    ```

#### Pourquoi

L'installeur écrit un `.gitlab-ci.yml` qui lance l'image Docker de MegaLinter dans un job. La
configuration partagée est lue en HTTPS, donc un projet GitLab peut étendre un fichier hébergé sur
GitHub.

<details markdown="1"><summary>Sous le capot : ce que l'agent a lancé</summary>

```text title="Ce que l'agent a lancé"
npx mega-linter-runner@beta --install --no-prompt --flavor javascript --setup-ci gitLabCI \
  --setup-default-branch main --release beta
glab mr create --fill
```

</details>

#### Vous devriez maintenant voir

Une merge request avec un job `megalinter` en échec : la CLI a des problèmes, que le Lab 3.3 corrige.

## En cas de problème

- **Le pipeline reste bloqué en « pending » ou échoue tout de suite** : l'identité de votre compte
  n'est pas vérifiée, donc les runners partagés le refusent. Vérifiez-la dans votre profil GitLab,
  puis relancez le pipeline
- **L'agent choisit une flavor à laquelle il manque un linter dont vous avez besoin** : demandez-lui de
  comparer la flavor avec les langages du projet

## Vérifiez votre travail

Donnez au cours l'URL de votre projet GitLab :

```text title="Demandez à votre agent"
Vérifiez mon travail sur le Lab 3.2 avec la CLI du cours :
npx -y github:oxsecurity/megalinter-training check --lab 3.2 --gitlab https://gitlab.com/<you>/megalinter-training-cli
```

## Pour aller plus loin

- [Installer dans GitLab CI](https://megalinter.io/latest/install-gitlab/)
