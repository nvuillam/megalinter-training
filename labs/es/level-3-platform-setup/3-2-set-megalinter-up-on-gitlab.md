---
id: lab-3-2
title: "Laboratorio 3.2 - El equipo de la CLI está en GitLab: configure MegaLinter allí"
description: "Lleve el cliente de línea de comandos de Patchwork a GitLab.com y deje que su agente configure MegaLinter en GitLab CI."
level: 3
lab: 2
lang: es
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

# Laboratorio 3.2 - El equipo de la CLI está en GitLab: configure MegaLinter allí

MegaLinter no está atado a GitHub. El equipo de Kwame mantiene el cliente de línea de comandos de
Patchwork en GitLab, y la misma configuración, la misma configuración compartida y las mismas skills
del agente funcionan allí.

## La situación

La oficina de Kwame usa GitLab desde hace años y no va a cambiar. "Las mismas reglas que Patchwork, por
favor, no queremos dos estándares." Este laboratorio lleva `patchwork-cli` a GitLab.com con MegaLinter
en su pipeline.

## Antes de empezar

- El Laboratorio 3.1 está terminado
- Una cuenta gratuita en [gitlab.com](https://gitlab.com/users/sign_up). Las cuentas nuevas deben verificar
  su identidad antes de que los pipelines puedan ejecutarse en los runners compartidos de GitLab: hágalo ahora en su perfil de GitLab
- GitLab.com gratuito incluye 400 minutos de cómputo al mes. Este nivel necesita unos seis pipelines

## Pasos

### 1. Dé a su agente acceso a GitLab

Objetivo: su agente puede crear proyectos y merge requests en GitLab.com.

#### Qué hacer

1. Envíe:

    ```text title="Pídale a su agente"
    Instale la CLI de GitLab (glab) y ayúdeme a iniciar sesión en gitlab.com.
    ```

2. Complete el inicio de sesión en su navegador cuando se le pida.

#### Lo que debería ver ahora

`glab auth status` indica que ha iniciado sesión en gitlab.com.

### 2. Cree el proyecto

Objetivo: `megalinter-training-cli` en GitLab.com, con el código de la CLI.

#### Qué hacer

1. Envíe:

    ```text title="Pídale a su agente"
    En una carpeta nueva junto a mi clon de Patchwork, escriba el proyecto de la CLI con la
    CLI del curso: npx -y github:oxsecurity/megalinter-training scaffold cli megalinter-training-cli
    Luego cree en mi cuenta un proyecto público de GitLab.com llamado megalinter-training-cli
    y haga push de la carpeta a ese proyecto.
    ```

#### Lo que debería ver ahora

`https://gitlab.com/<you>/megalinter-training-cli`, público, con `bin/`, `lib/` y el README.

### 3. Configure MegaLinter en GitLab CI

Objetivo: un pipeline que ejecute MegaLinter y extienda la configuración compartida.

#### Qué hacer

1. Envíe:

    ```text title="Pídale a su agente"
    En megalinter-training-cli, use la skill megalinter-setup para configurar MegaLinter
    solo en GitLab CI (sin modo nativo para este proyecto), con la versión beta. Haga que su
    .mega-linter.yml extienda nuestro mega-linter-base.yml compartido. Haga commit en una
    nueva rama, haga push y abra una merge request. Dígame el resultado del pipeline, sin
    corregir nada.
    ```

#### Por qué

El instalador escribe un `.gitlab-ci.yml` que ejecuta la imagen Docker de MegaLinter en un job. La
configuración compartida se lee por HTTPS, así que un proyecto de GitLab puede extender un archivo
alojado en GitHub.

<details markdown="1"><summary>Bajo el capó: lo que ejecutó el agente</summary>

```text title="Lo que ejecutó el agente"
npx mega-linter-runner@beta --install --no-prompt --flavor javascript --setup-ci gitLabCI \
  --setup-default-branch main --release beta
glab mr create --fill
```

</details>

#### Lo que debería ver ahora

Una merge request con un job `megalinter` fallido: la CLI tiene hallazgos, que el Laboratorio 3.3 corrige.

## Si algo sale mal

- **El pipeline se queda en "pending" o falla de inmediato**: la identidad de su cuenta no está verificada,
  así que los runners compartidos la rechazan. Verifíquela en su perfil de GitLab y vuelva a ejecutar el pipeline
- **El agente elige un flavor al que le falta un linter que usted necesita**: pídale que compare el flavor
  con los lenguajes del proyecto

## Verifique su trabajo

Indique al curso la URL de su proyecto de GitLab:

```text title="Pídale a su agente"
Verifique mi trabajo del Laboratorio 3.2 con la CLI del curso:
npx -y github:oxsecurity/megalinter-training check --lab 3.2 --gitlab https://gitlab.com/<you>/megalinter-training-cli
```

## Para profundizar

- [Instalar en GitLab CI](https://megalinter.io/latest/install-gitlab/)
