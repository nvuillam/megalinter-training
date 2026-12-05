---
id: lab-3-12
title: "Laboratorio 3.12 - Mantenga MegaLinter actualizado"
description: "Deje que Dependabot o Renovate propongan las actualizaciones de MegaLinter, y actualice con su agente."
level: 3
lab: 12
lang: es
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

# Laboratorio 3.12 - Mantenga MegaLinter actualizado

Los linters mejoran cada semana: reglas nuevas, menos falsos positivos, correcciones de seguridad. Una
configuración que nunca cambia se queda atrás sin que nadie lo note. Este laboratorio hace que las
actualizaciones lleguen como pull requests, y muestra cómo el agente actualiza una configuración cuando
sale una versión mayor.

## La situación

Ravi descubrió que `reviewer-stats` ejecutaba un MegaLinter de hace dos años. Maya quiere que todos los
repositorios reciban las actualizaciones de MegaLinter sin que nadie tenga que acordarse.

## Antes de empezar

- El Laboratorio 3.11 está terminado

## Pasos

### 1. Active las actualizaciones automáticas

Objetivo: una pull request cada vez que MegaLinter (y las demás actions) tiene una versión nueva.

#### Qué hacer

1. Envíe:

    ```text title="Pídale a su agente"
    Configure Dependabot en Patchwork para GitHub Actions, semanalmente, para que la action de
    MegaLinter y las demás actions reciban pull requests de actualización. Abra una pull request.
    ```

2. Fusiónela.

#### Por qué

Dependabot y Renovate leen los workflows y proponen una pull request por cada versión nueva. Su
comprobación de MegaLinter se ejecuta en esa pull request, así que usted ve si la nueva versión encuentra
algo nuevo antes de fusionar. Dependabot no actualiza el `rev` de los hooks de pre-commit: Renovate
sí lo hace, o la actualización del paso 2.

#### Lo que debería ver ahora

`.github/dependabot.yml` en `main` (o una configuración de Renovate si la prefiere).

### 2. Actualice con el agente

Objetivo: una pull request de actualización, hecha por la skill.

#### Qué hacer

1. Envíe:

    ```text title="Pídale a su agente"
    Use la skill megalinter-setup en modo de actualización en Patchwork: lleve el workflow, la
    configuración, los hooks de pre-commit y las skills de MegaLinter a la última versión de
    lo que usamos, conservando nuestras personalizaciones. Abra una pull request con MegaLinter
    en su título, y vigílela
    hasta que esté en verde.
    ```

2. Fusiónela.

#### Por qué

Una versión mayor puede cambiar plantillas, valores por defecto y nombres de variables. El modo de
actualización ejecuta el actualizador oficial, vuelve a aplicar sus personalizaciones y renueva las skills
y los subagentes, algo que un simple cambio de versión no hace.

#### Lo que debería ver ahora

Una pull request fusionada que actualiza MegaLinter. Si no había nada que actualizar, su diff es pequeño:
también es un resultado correcto.

## Si algo sale mal

- **Dependabot no propone nada para MegaLinter**: Dependabot sigue las etiquetas de versión, y `@beta` es
  una rama móvil que nunca actualiza. Cuando se publique v11, fije `v11` y Dependabot seguirá sus
  actualizaciones

## Verifique su trabajo

```text title="Pídale a su agente"
Verifique mi trabajo del Laboratorio 3.12 con la CLI del curso:
npx -y github:oxsecurity/megalinter-training check --lab 3.12
```

## Para profundizar

- [Elegir una versión de MegaLinter](https://megalinter.io/latest/install-version/)
