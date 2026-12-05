---
id: lab-2-5
title: "Lab 2.5 - Secrets et dépendances vulnérables"
description: "Retirez le secret du hackathon, montez les versions vulnérables et justifiez les exclusions restantes, avec votre agent."
level: 2
lab: 5
lang: fr
depends_on:
  variables: [REPOSITORY_TRIVY_ARGUMENTS]
  runner_options: []
  skills: [megalinter-fix, megalinter-check]
  linters: [REPOSITORY_BETTERLEAKS, REPOSITORY_SECRETLINT, REPOSITORY_TRIVY, REPOSITORY_OSV_SCANNER, REPOSITORY_GRYPE]
  reporters: []
  ci: [gitHubActions]
  docs: [config-variables-security]
  hooks: []
source_rev: 8361403467d6
---

# Lab 2.5 - Secrets et dépendances vulnérables

La pull request des coéquipiers contient une clé d'API dans le code, un mot de passe dans une URL de
webhook, et des paquets avec des vulnérabilités connues. Ce lab retire les secrets, met à jour les
paquets, et merge la pull request au vert.

## La situation

Aiko a collé la clé de l'hébergeur de code dans `github_client.py` « juste pour la démo ». Tomás a mis
le mot de passe du webhook dans son URL. Et `PyYAML 5.3`, `Jinja2 2.10`, `lodash 4.17.15` et
`axios 0.21.1` étaient les versions d'un vieux tutoriel. Cinq scanners les ont trouvés : betterleaks,
secretlint, trivy, osv-scanner et grype.

## Avant de commencer

- Le Lab 2.4 est terminé, et votre clone est sur la branche des coéquipiers

## Étapes

### 1. Retirez les secrets

Objectif : plus aucun secret dans le code.

#### À faire

1. Envoyez :

    ```text title="Demandez à votre agent"
    Retirez les deux secrets que MegaLinter a trouvés sur cette branche : lisez
    PATCHWORK_API_KEY depuis une variable d'environnement dans github_client.py, et
    déplacez aussi les identifiants du webhook de config/notifications.yml vers des
    variables d'environnement. Documentez les deux variables dans le README. Commitez.
    ```

#### Pourquoi

Un secret dans un dépôt a fuité dès qu'il est poussé : le retirer du code arrête la fuite, il ne
l'annule pas. Dans la vraie vie, vous **révoqueriez aussi la clé** et en créeriez une nouvelle, car les
anciens commits la contiennent toujours. Celle-ci est fausse, faite pour le cours, il n'y a donc rien à
révoquer.

#### Vous devriez maintenant voir

`os.environ` dans `github_client.py`, plus de mot de passe dans `notifications.yml`, et deux variables
documentées.

### 2. Mettez à jour les paquets vulnérables

Objectif : aucune dépendance avec une vulnérabilité connue.

#### À faire

1. Envoyez :

    ```text title="Demandez à votre agent"
    Mettez à jour les dépendances vulnérables signalées par trivy, osv-scanner et grype
    vers les premières versions qui les corrigent, dans api/requirements.txt et dans
    web/package.json avec son fichier de lock. Vérifiez que l'API s'importe toujours.
    Commitez.
    ```

#### Pourquoi

La mise à jour est la correction. Une entrée d'exclusion est réservée au cas rare où aucune version
corrigée n'existe ou où le code vulnérable est prouvé inaccessible, et elle demande alors une raison et
idéalement une date d'expiration.

#### Vous devriez maintenant voir

`PyYAML`, `Jinja2`, `lodash` et `axios` dans des versions récentes, et le fichier de lock mis à jour.

### 3. Mergez la pull request des coéquipiers

Objectif : tout le hackathon sur `main`, au vert.

#### À faire

1. Envoyez :

    ```text title="Demandez à votre agent"
    Poussez la branche et surveillez le check MegaLinter de la pull request des
    coéquipiers avec le skill megalinter-check. Si quelque chose est encore rouge,
    traitez-le comme nous l'avons fait aux Labs 2.3 et 2.4. Dites-moi quand c'est au vert.
    ```

2. Mergez la pull request sur GitHub.

#### Pourquoi

C'est le moment que Tomás attendait : son code sur `main`, sans baisser la barre fixée au Niveau 1. Le
ruleset du Lab 1.5 aurait refusé toute autre chose.

#### Vous devriez maintenant voir

La pull request de Tomás mergée, avec un check **MegaLinter** au vert.

## En cas de problème

- **Une vulnérabilité n'a pas encore de version corrigée** : demandez à votre agent d'ignorer ce seul
  identifiant dans le fichier d'exclusions du scanner, avec un commentaire donnant la raison et une date
  pour revérifier
- **La push protection de GitHub bloque un push** : elle a trouvé un vrai motif de secret. Retirez le
  secret du commit avant de pousser ; la clé du cours est conçue pour ne jamais la déclencher

## Vérifiez votre travail

```text title="Demandez à votre agent"
Vérifiez mon travail sur le Lab 2.5 avec la CLI du cours :
npx -y github:oxsecurity/megalinter-training check --lab 2.5
```

## Pour aller plus loin

- [Variables de sécurité](https://megalinter.io/latest/config-variables-security/)
- [Retirer des données sensibles d'un dépôt](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)
