---
id: lab-3-9
title: "Laboratorio 3.9 - Despliegue en un código heredado sin bloquear al equipo"
description: "Lleve MegaLinter a un servicio antiguo: los errores nuevos bloquean, los antiguos disminuyen pull request tras pull request."
level: 3
lab: 9
lang: es
depends_on:
  variables: [VALIDATE_ALL_CODEBASE, DISABLE_ERRORS_LINTERS, EXTENDS]
  runner_options: [--install]
  skills: [megalinter-setup, megalinter-check, megalinter-fix]
  linters: []
  reporters: []
  ci: [gitHubActions]
  docs: [install-github, config-variables]
  hooks: []
source_rev: 6b00cfffefff
---

# Laboratorio 3.9 - Despliegue en un código heredado sin bloquear al equipo

Una primera ejecución de MegaLinter sobre código antiguo encuentra cientos de errores. Activarlo como
comprobación bloqueante detiene al equipo durante semanas; activarlo como simple aviso no cambia nada.
Este laboratorio no hace ninguna de las dos cosas: los linters que ya están limpios bloquean de inmediato,
y la deuda de los demás se salda de uno en uno.

## La situación

El equipo de plataforma de Ravi es responsable de `reviewer-stats`, un servicio más antiguo que Patchwork
que calcula cuánto tiempo esperan las pull requests una revisión. Patchwork lee sus cifras. Ravi: "Inclúyalo,
pero mi equipo entrega cada día. Nada puede bloquearnos durante semanas."

## Antes de empezar

- Los Laboratorios 3.1 y 3.6 están terminados: la configuración compartida y su flavor existen

## Pasos

### 1. Cree el repositorio

Objetivo: `megalinter-training-legacy` en GitHub con el código de reviewer-stats.

#### Qué hacer

1. Envíe:

    ```text title="Pídale a su agente"
    En una carpeta nueva junto a mi clon de Patchwork, escriba el proyecto heredado con la
    CLI del curso: npx -y github:oxsecurity/megalinter-training scaffold legacy megalinter-training-legacy
    Luego cree un repositorio público de GitHub megalinter-training-legacy en mi cuenta
    y haga push.
    ```

#### Lo que debería ver ahora

`https://github.com/<you>/megalinter-training-legacy` con `stats/`, `scripts/`, `reports/` y `docs/`.

### 2. Configúrelo en modo de despliegue progresivo

Objetivo: MegaLinter activo, nada bloqueante todavía, el código nuevo cumple el estándar.

#### Qué hacer

1. Envíe:

    ```text title="Pídale a su agente"
    En megalinter-training-legacy, use la skill megalinter-setup para configurar MegaLinter en
    GitHub Actions con la versión beta, extendiendo nuestro mega-linter-base.yml compartido. Luego
    configure un despliegue progresivo: las pull requests analizan solo sus archivos modificados, los push
    a main analizan todo el repositorio, y
    cada linter que tenga errores en el código actual pasa a DISABLE_ERRORS_LINTERS
    con un comentario "legacy debt, remove when fixed". Abra una pull request, déjela en verde,
    y avíseme antes de fusionarla.
    ```

2. Fusiónela.

#### Por qué

Dos ajustes funcionan juntos. `VALIDATE_ALL_CODEBASE` en false en las pull requests significa que un
cambio se verifica en los archivos que toca: un error nuevo en un archivo modificado se reporta.
`DISABLE_ERRORS_LINTERS` mantiene los linters en ejecución y reportando, pero sus errores no hacen fallar
la ejecución. La lista es la deuda, por escrito; cada entrada eliminada es deuda pagada.

#### Lo que debería ver ahora

Una pull request fusionada; `DISABLE_ERRORS_LINTERS` enumera los linters con deuda; el comentario de
MegaLinter los muestra como warnings, no como errores.

### 3. Salde la deuda de un linter

Objetivo: la lista con una entrada menos.

#### Qué hacer

1. Envíe:

    ```text title="Pídale a su agente"
    En megalinter-training-legacy, elija el linter de DISABLE_ERRORS_LINTERS con
    menos errores, corríjalos todos en una rama nueva, quítelo de la lista y abra una
    pull request. Vigílela hasta que esté en verde.
    ```

2. Fusiónela.

#### Por qué

Ese es el ritmo del despliegue: un linter cada vez, una pull request por linter, lo bastante pequeña para
revisarla. La lista disminuye, y un linter eliminado de ella nunca puede retroceder, porque vuelve a bloquear.

#### Lo que debería ver ahora

La segunda pull request fusionada, y `DISABLE_ERRORS_LINTERS` con una entrada menos.

## Si algo sale mal

- **El modo diff no analiza nada**: el checkout debe recuperar el historial (`fetch-depth: 0`)
- **El agente quiere corregirlo todo a la vez**: niéguese; un diff de 300 líneas en todo un servicio es la
  revisión que nadie hace bien

## Verifique su trabajo

```text title="Pídale a su agente"
Verifique mi trabajo del Laboratorio 3.9 con la CLI del curso:
npx -y github:oxsecurity/megalinter-training check --lab 3.9
```

## Para profundizar

- [DISABLE_ERRORS_LINTERS y las demás variables comunes](https://megalinter.io/latest/config-variables/)
