---
id: lab-2-9
title: "Laboratorio 2.9 - Una CI más rápida"
description: "Analice solo los archivos modificados en las pull requests, todo el repositorio en main, y cancele las ejecuciones obsoletas."
level: 2
lab: 9
lang: es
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

# Laboratorio 2.9 - Una CI más rápida

Por defecto, MegaLinter analiza todo el repositorio en cada ejecución. Es lo correcto en `main`. En una
pull request, lo que importa son los archivos modificados, y la ejecución de un commit que usted ya
reemplazó es tiempo perdido.

## La situación

El job de MegaLinter de Patchwork tarda ahora varios minutos, porque la imagen es grande y cada archivo
se analiza en cada push. El equipo hace push a menudo. Maya pide una respuesta más rápida sin debilitar
`main`.

## Antes de empezar

- El Laboratorio 2.8 está terminado

## Pasos

### 1. Analice los cambios en las pull requests, todo en main

Objetivo: `VALIDATE_ALL_CODEBASE` depende del evento.

#### Qué hacer

1. Envíe:

    ```text title="Pídale a su agente"
    Cambie nuestro workflow de MegaLinter para que las pull requests analicen solo los
    archivos modificados y los push a main analicen todo el repositorio, y asegúrese de que
    se cancelan las ejecuciones de un commit obsoleto. Explique lo que cambió. Abra una
    pull request y vigílela.
    ```

2. Fusiónela cuando esté en verde.

#### Por qué

`VALIDATE_ALL_CODEBASE: false` analiza los archivos del diff, lo que necesita el historial de git
completo (`fetch-depth: 0` en el checkout). Analizar todo en `main` detecta lo que un diff no puede ver,
como una regla nueva en un linter actualizado. Un grupo `concurrency` con `cancel-in-progress` detiene la
ejecución de un commit que usted reemplazó.

<details markdown="1"><summary>Bajo el capó: lo que cambió el agente</summary>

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

#### Lo que debería ver ahora

La ejecución de MegaLinter de la pull request lista solo los linters afectados por sus archivos, y tarda
menos.

### 2. Considere una imagen más pequeña

Objetivo: saber si un flavor sería más rápido.

#### Qué hacer

1. Envíe:

    ```text title="Pídale a su agente"
    Mire el último informe de MegaLinter de main: ¿hay algún flavor de MegaLinter que
    contenga todos los linters que usamos? No cambie nada, solo dígame cuál y qué
    ganaríamos.
    ```

#### Por qué

MegaLinter muestra una sugerencia de flavor cuando una imagen más pequeña cubre todos sus linters
activos. Patchwork usa muchos lenguajes, así que la respuesta puede ser "ningún flavor oficial encaja".
El Laboratorio 3.6 construye uno personalizado.

#### Lo que debería ver ahora

Una respuesta que nombra un flavor, o que dice que ninguno encaja y por qué.

## Si algo sale mal

- **La ejecución sobre el diff no analiza nada**: el checkout solo trajo un commit. Se necesita
  `fetch-depth: 0`

## Verifique su trabajo

```text title="Pídale a su agente"
Verifique mi trabajo del Laboratorio 2.9 con la CLI del curso:
npx -y github:oxsecurity/megalinter-training check --lab 2.9
```

## Para profundizar

- [Flavors](https://megalinter.io/latest/flavors/)
- [VALIDATE_ALL_CODEBASE y las demás variables comunes](https://megalinter.io/latest/config-variables/)
