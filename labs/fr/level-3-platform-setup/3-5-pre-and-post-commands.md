---
id: lab-3-5
title: "Lab 3.5 - Commandes avant et après"
description: "Préparez l'espace de travail avant que les linters tournent et agissez après, avec PRE_COMMANDS et POST_COMMANDS."
level: 3
lab: 5
lang: fr
depends_on:
  variables: [PRE_COMMANDS, POST_COMMANDS]
  runner_options: []
  skills: [megalinter-setup]
  linters: [PYTHON_MYPY]
  reporters: []
  ci: [gitHubActions]
  docs: [config-precommands, config-postcommands]
  hooks: []
source_rev: 68ef320dc2f2
---

# Lab 3.5 - Commandes avant et après

Certains linters ont besoin que le projet soit préparé d'abord : dépendances installées, fichier
généré. Certaines équipes veulent faire quelque chose une fois les linters passés. `PRE_COMMANDS` et
`POST_COMMANDS` lancent des commandes autour des linters, au sein de l'exécution de MegaLinter.

## La situation

mypy vérifie l'API de Patchwork, mais il ne voit pas les types de `requests` et `PyYAML` car ils ne
sont pas installés là où il tourne, alors il ignore ce qu'il ne peut pas résoudre. Maya veut aussi que
chaque exécution laisse un résumé d'une ligne dans le log du job.

## Avant de commencer

- Le Lab 3.4 est terminé

## Étapes

### 1. Installez les dépendances de l'API avant les linters

Objectif : mypy voit les vrais types des dépendances.

#### À faire

1. Envoyez :

    ```text title="Demandez à votre agent"
    Lisez https://megalinter.io/latest/config-precommands/ et ajoutez au .mega-linter.yml
    de Patchwork une entrée PRE_COMMANDS qui installe api/requirements.txt et les stubs de types
    de requests et PyYAML dans l'environnement Python qu'utilise mypy, pour que mypy les
    vérifie. Expliquez où elle tourne et quelles options vous avez choisies.
    ```

#### Pourquoi

Une pré-commande tourne dans le conteneur MegaLinter avant tout linter. Son option `venv` la lance dans
l'environnement virtuel d'un linter Python donné, pour que les paquets ne soient visibles que de ce
linter. Utilisez-la pour ce dont les linters ont besoin, jamais pour un build complet.

#### Vous devriez maintenant voir

Une entrée `PRE_COMMANDS` avec sa `command`, et une explication de `venv` et `continue_if_failed`.

### 2. Ajoutez une post-commande

Objectif : quelque chose d'utile une fois les linters passés.

#### À faire

1. Envoyez :

    ```text title="Demandez à votre agent"
    Ajoutez une entrée POST_COMMANDS qui affiche un résumé d'une ligne de l'exécution, comme le
    nombre de fichiers dans megalinter-reports. Ouvrez une pull request avec les deux changements
    et surveillez-la jusqu'à ce qu'elle soit au vert.
    ```

2. Mergez-la.

#### Pourquoi

Les post-commandes tournent après les linters, avant que les reporters aient terminé : un bon endroit
pour une notification, un résumé, ou le nettoyage de ce qu'une pré-commande a créé.

#### Vous devriez maintenant voir

Dans le log du job MegaLinter, la pré-commande avant les linters et votre résumé à la fin, et la pull
request mergée au vert.

## En cas de problème

- **La pré-commande échoue et MegaLinter s'arrête** : `continue_if_failed: false` le fait s'arrêter
  exprès. Lisez la sortie de la commande dans le log
- **mypy signale maintenant de nouvelles erreurs** : il voit plus de types, donc il trouve plus de
  problèmes. Corrigez-les : ils sont réels

## Vérifiez votre travail

```text title="Demandez à votre agent"
Vérifiez mon travail sur le Lab 3.5 avec la CLI du cours :
npx -y github:oxsecurity/megalinter-training check --lab 3.5
```

## Pour aller plus loin

- [Pré-commandes](https://megalinter.io/latest/config-precommands/) et [post-commandes](https://megalinter.io/latest/config-postcommands/)
