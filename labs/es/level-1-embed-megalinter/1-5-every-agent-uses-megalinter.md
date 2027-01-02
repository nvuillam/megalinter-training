---
id: lab-1-5
title: "Laboratorio 1.5 - Todos los agentes del equipo usan MegaLinter"
description: "Pida a todos los agentes de programación que verifiquen su propio trabajo con MegaLinter, y haga commit de las skills de MegaLinter para todo el equipo."
level: 1
lab: 5
lang: es
depends_on:
  variables: []
  runner_options: []
  skills: [megalinter, megalinter-check, megalinter-fix, megalinter-setup]
  linters: []
  reporters: []
  ci: []
  docs: [install-agent-skills, agent-plugins, agentic-engineering]
  hooks: []
screenshots:
  - annotated/agent/1-5-agents
  - annotated/agent/1-5-question
  - annotated/agent/1-5-skills
source_rev: "27a4224e6396"
---

# Laboratorio 1.5 - Todos los agentes del equipo usan MegaLinter

MegaLinter ya se ejecuta en su máquina y en la CI, pero solo usted lo sabe. Este laboratorio lo escribe
donde mira todo agente: el propio repositorio.

## La situación

Aiko usa Codex, Tomás usa Copilot, Ravi usa Cursor. Sus agentes escriben código que falla en MegaLinter
en la CI, porque nada les dice que verifiquen antes: una comprobación en rojo, un nuevo prompt, otros diez
minutos. Maya: "Haga que el repositorio enseñe a los agentes."

## Antes de empezar

- El Laboratorio 1.4 está terminado: la configuración de MegaLinter está fusionada en `main`

## Pasos

### 1. Escriba las instrucciones para los agentes

Objetivo: todo agente verifica su trabajo antes de decir que ha terminado.

#### Qué hacer

1. Envíe:

    ```text title="Pídale a su agente"
    Añada a AGENTS.md: verifique su trabajo con MegaLinter en esta máquina antes de decir
    que ha terminado, y no desactive nunca una regla sin preguntarme.
    ```

#### Por qué

La mayoría de los agentes de programación leen `AGENTS.md` al inicio de cada sesión. `CLAUDE.md` y
`GEMINI.md` ya apuntan a él, así que dos reglas en un solo archivo llegan a todos los agentes del equipo:

- **Verificar antes de decir que ha terminado**: el agente encuentra y corrige sus propios errores,
  mientras todavía sabe por qué escribió el código
- **No desactivar nunca una regla sin preguntar**: el camino más rápido hacia una comprobación en verde es
  apagarla. Esa decisión sigue siendo de usted

#### Lo que debería ver ahora

`AGENTS.md` con las dos reglas nuevas: verificar con MegaLinter **(1)**, no desactivar nunca una regla sin
preguntar **(2)**. El agente las resume **(3)**. `CLAUDE.md` sigue apuntando a `AGENTS.md` **(4)**: no hay
nada que copiar.

![VS Code muestra AGENTS.md con sus dos reglas nuevas, junto al resumen del agente y la referencia de CLAUDE.md](../../_assets/annotated/agent/1-5-agents.png)

### 2. Comparta las skills con el repositorio

Objetivo: todo agente sabe usar MegaLinter, incluso sin el plugin.

#### Qué hacer

1. Envíe:

    ```text title="Pídale a su agente"
    Haga commit de las skills de MegaLinter para todos los agentes del equipo
    (https://megalinter.io/latest/install-agent-skills/), y abra una pull request con
    AGENTS.md. Avíseme cuando esté en verde.
    ```

2. El agente puede preguntarle antes de añadir una excepción, por ejemplo sobre el archivo de bloqueo de
   las skills: es su segunda regla en acción **(5)**. Acepte cuando la excepción cubra un solo archivo o
   una sola carpeta, con un motivo.

    ![Claude Code pregunta antes de excluir un archivo de un linter de seguridad, con su motivo](../../_assets/annotated/agent/1-5-question.png)

3. Cuando esté en verde, lea el comentario de MegaLinter y fusione la pull request, luego dígale a su
   agente:

    ```text title="Pídale a su agente"
    He fusionado la pull request: vuelva a un main actualizado.
    ```

#### Por qué

`AGENTS.md` dice cuándo usar MegaLinter, las skills dicen cómo. Una skill incluida en el repositorio viaja
con él: un compañero que clona Patchwork obtiene las skills de la versión que el equipo acordó. Claude Code
también puede activar un plugin para un proyecto en su `.claude/settings.json` incluido en el repositorio.

#### Lo que debería ver ahora

Las skills en el repositorio (por ejemplo `.agents/skills/megalinter-check/SKILL.md`), o el plugin
activado en `.claude/settings.json`, y la pull request fusionada. MegaLinter no debe analizar ni
corregir estos archivos copiados: el agente excluye sus carpetas con un motivo en `.mega-linter.yml`
**(6)**, y le señala esta decisión para que usted la revise **(7)**:

![VS Code muestra la exclusión de las skills incluidas en el repositorio en .mega-linter.yml, junto a la explicación del agente sobre esta excepción](../../_assets/annotated/agent/1-5-skills.png)

## Si algo sale mal

- **MegaLinter analiza las skills incluidas en el repositorio**: son Markdown y siguen las reglas de
  MegaLinter; si un linter no está de acuerdo con ellas, excluya la carpeta de las skills con un motivo
- **Su agente lista cada skill dos veces**: tiene el plugin y las skills incluidas en el repositorio. Ambos
  funcionan. Para conservar uno solo, desinstale el plugin en su máquina: el repositorio ya contiene las
  skills
- **El agente escribe las reglas en `CLAUDE.md` o `GEMINI.md`**: pídale que las mueva a `AGENTS.md`, el
  único archivo que lee todo agente

## Verifique su trabajo

```text title="Pídale a su agente"
Verifique mi trabajo del Laboratorio 1.5 con la CLI del curso:
npx -y github:oxsecurity/megalinter-training check --lab 1.5
```

## Para profundizar

- [MegaLinter para agentes de programación](https://megalinter.io/latest/agentic-engineering/)
- [Instalar las skills](https://megalinter.io/latest/install-agent-skills/)
