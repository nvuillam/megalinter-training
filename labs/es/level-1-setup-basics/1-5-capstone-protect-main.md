---
id: lab-1-5
title: "Laboratorio 1.5 - Proyecto final: proteja main y entregue una funcionalidad en verde"
description: "Exija la comprobación de MegaLinter en main y luego entregue una pequeña funcionalidad mediante una pull request en verde."
level: 1
lab: 5
lang: es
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

# Laboratorio 1.5 - Proyecto final: proteja main y entregue una funcionalidad en verde

Una comprobación que nadie está obligado a pasar es una sugerencia. Este laboratorio convierte MegaLinter
en una barrera en `main` y luego demuestra que funciona con un cambio real, de la petición a la fusión.

## La situación

Maya pide una pequeña funcionalidad: la API debe aceptar el número de revisores que sugerir, en lugar de
siempre tres. Antes de escribirla, usted se asegura de que ningún cambio llegue a `main` sin MegaLinter.

## Antes de empezar

- El Laboratorio 1.4 está terminado: `main` tiene la configuración de MegaLinter y está en verde

## Pasos

### 1. Exija la comprobación de MegaLinter en main

Objetivo: GitHub se niega a fusionar una pull request cuya comprobación de MegaLinter falló.

#### Qué hacer

1. En su fork, abra **Settings**, luego **Rules**, luego **Rulesets**, y haga clic en **New ruleset** y
   después en **New branch ruleset**.
2. Llámelo `main`, ponga **Enforcement status** en **Active** y, en **Target branches**, añada la
   rama por defecto.
3. Marque **Require status checks to pass**, haga clic en **Add checks**, escriba `MegaLinter` y selecciónelo.
4. Haga clic en **Create**.

#### Por qué

Un ruleset es la forma en que un equipo dice "esta comprobación es la barrera". Funciona igual para
usted, para sus compañeros y para sus agentes. La comprobación se identifica por su nombre, `MegaLinter`,
que es el nombre del job en su workflow.

#### Lo que debería ver ahora

**Settings**, **Rules**, **Rulesets** muestra `main` como Active.

### 2. Entregue la funcionalidad con su agente

Objetivo: una funcionalidad fusionada mediante una pull request en verde.

#### Qué hacer

1. Envíe:

    ```text title="Pídale a su agente"
    En una nueva rama, haga que la API de Patchwork acepte un número opcional de revisores
    que sugerir (3 por defecto) en handle_request y suggest_reviewers, con un test. Ejecute la
    verificación nativa de MegaLinter antes de hacer commit, corrija lo que indique, y luego haga push
    y abra una pull request. Vigile la comprobación de MegaLinter con la skill megalinter-check hasta
    que esté en verde.
    ```

2. Cuando la comprobación esté en verde, fusione la pull request.

#### Por qué

Este es el ciclo que usará cada día: el agente escribe, la verificación nativa responde en segundos, la
CI lo confirma con todos los linters, y el ruleset garantiza que nada se salte el último paso.

#### Lo que debería ver ahora

La pull request fusionada con una comprobación **MegaLinter** en verde. Con una comprobación en rojo, el
botón **Merge pull request** se queda gris.

## Ha terminado el Nivel 1

Configuró MegaLinter en la CI y en modo nativo con su agente, alcanzó una base en verde sin ocultar
nada, e hizo de MegaLinter la barrera de `main`.

## Si algo sale mal

- **`MegaLinter` no aparece en Add checks**: GitHub solo propone comprobaciones que se ejecutaron en los
  últimos días. Haga push de cualquier commit a una pull request para que se ejecute y vuelva a intentarlo
- **El botón Merge pull request está en verde aunque MegaLinter falló**: el ruleset no está Active, o apunta a
  otra rama

## Verifique su trabajo

```text title="Pídale a su agente"
Verifique mi trabajo del Nivel 1 con la CLI del curso:
npx -y github:oxsecurity/megalinter-training check --level 1
```

Cuando todos los laboratorios pasen, reclame su insignia **MegaLinter Setup Basics**:

```text title="Pídale a su agente"
Deme el enlace para reclamar mi insignia del Nivel 1:
npx -y github:oxsecurity/megalinter-training claim --level 1
```

Abra el enlace, elija **Level 1** en la lista, añada la URL de su perfil de LinkedIn si quiere la
insignia en él, y envíe. La auditoría responde en el issue en pocos minutos.

## Para profundizar

- [Acerca de los rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets)
