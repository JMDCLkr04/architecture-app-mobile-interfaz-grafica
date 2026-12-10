# Guía del equipo

Este documento reparte el trabajo pendiente y explica cómo entregarlo por Pull Request. Cada tarea tiene su propia guía con el alcance, el diseño propuesto, los PRs esperados y la lista de verificación.

Antes de escribir código lee el [`AGENTS.md`](../../AGENTS.md) del móvil. Si tu tarea toca el backend, lee también el `AGENTS.md` de `architecture-app-backend`. Esas reglas aplican aunque no uses un agente de IA. Si usas uno, pídele que las lea primero.

## Asignaciones

| Tarea | Guía | Repos |
| --- | --- | --- |
| UI 1: sistema visual y modo oscuro | [ui-foundations-dark-mode.md](./ui-foundations-dark-mode.md) | móvil |
| UI 2: rediseño de pantallas | [ui-screens.md](./ui-screens.md) | móvil |
| Logo e ícono de la app | [app-icon.md](./app-icon.md) | móvil |
| Notificaciones push remotas | [push-notifications.md](./push-notifications.md) | backend y móvil |

Las dos tareas de UI dependen una de la otra: UI 1 publica primero los tokens del tema y UI 2 los consume. El orden está en cada guía.

## Flujo de trabajo con Pull Requests

`main` siempre debe compilar. Nadie hace push directo a `main`: todo entra por PR y Pedro revisa y hace el merge.

### 1. Prepara tu copia

```bash
git clone https://github.com/pedroAlay19/architecture-app-mobile.git
cd architecture-app-mobile
npm install
```

Crea un archivo `.env` con `EXPO_PUBLIC_API_URL=<url del backend>`. Pide la URL a Pedro. No subas tu `.env` en ningún commit.

### 2. Una rama por PR

Parte siempre de `main` actualizado:

```bash
git switch main
git pull --rebase origin main
git switch -c feat/ui-theme-tokens
```

Nombres de rama: `<tipo>/<tema-corto>` en inglés, por ejemplo `feat/ui-theme-tokens`, `feat/ui-projects-screens`, `chore/app-icon`, `feat/push-device-registration`.

### 3. Commits

- Conventional Commits en inglés, en imperativo y con scope: `feat(theme): add dark palette`, `style(projects): restyle the project card`, `chore(assets): replace the default app icon`.
- Un cambio lógico por commit. No mezcles un rediseño con un arreglo de lógica.
- Antes de cada push:

  ```bash
  npx tsc --noEmit
  npm run lint
  ```

  En el backend: `npm run lint` y `npx tsc --noEmit`.

### 4. PRs pequeños

- Un PR resuelve una sola cosa y se revisa en menos de 20 minutos. Como referencia, menos de ~400 líneas cambiadas sin contar imágenes.
- Si tu tarea es grande, divídela en los PRs que propone tu guía.
- Antes de abrir el PR, actualiza tu rama con `main`:

  ```bash
  git fetch origin
  git rebase origin/main
  # resuelve conflictos, vuelve a correr tsc y lint
  git push --force-with-lease
  ```

  Usa `--force-with-lease` y nunca `--force` a secas: así no pisas trabajo ajeno.

### 5. Abre el PR

```bash
git push -u origin feat/ui-theme-tokens
gh pr create --base main --fill   # o desde la web de GitHub
```

GitHub carga la plantilla de `.github/pull_request_template.md`. Complétala entera:

- **Qué cambia y por qué**, en dos o tres líneas.
- **Cómo probarlo**: pasos concretos (usuario de prueba, pantalla, acción).
- **Capturas**: antes y después. En UI, en modo claro y oscuro.
- **Checklist** de la plantilla marcada con honestidad. Si algo no se cumple, explica por qué.

Abre el PR como **Draft** si todavía no está listo y quieres opinión temprana.

### 6. Revisión

- Responde cada comentario con un commit nuevo o con una explicación. No resuelvas conversaciones ajenas: lo hace quien comentó.
- No hagas merge de tu propio PR. Pedro hace *Squash and merge* cuando el PR está aprobado y actualizado con `main`.
- Después del merge borra la rama y parte de `main` actualizado para el siguiente PR.

### 7. Si te bloqueas

Abre un *Issue* o comenta en tu PR con lo que intentaste, el error exacto y lo que esperabas. Para decisiones que cambian el diseño (agregar una librería, cambiar un endpoint, tocar un archivo de otra tarea), pregunta antes de implementar.
