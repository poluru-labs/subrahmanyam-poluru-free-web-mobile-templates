# Opsbridge — Incident triage

Fictional Angular board with three sample incidents, three sample on-call rows, and three sample postmortems. Brand color **#DC2626**.

Created by [Subrahmanyam Poluru](https://polurus.com).

## Preview

```bash
cd web/angular/ai-incident-triage-console
npm install
npm start
```

Open the URL the CLI prints (default [http://localhost:4200](http://localhost:4200)).

## Screens

| Path           | What it shows                                                         |
| -------------- | --------------------------------------------------------------------- |
| `/`            | Three sample incidents, status filters, and counts that match lists   |
| `/incidents`   | The three sample incident rows                                        |
| `/on-call`     | Three sample on-call rows                                             |
| `/postmortems` | Three sample postmortem rows                                          |

Keep an incident note stays on this page. Nothing is declared.

## Scripts

| Command         | Description          |
| --------------- | -------------------- |
| `npm start`     | Dev server           |
| `npm run build` | Production SSR build |
| `npm test`      | Unit tests           |
| `npm run lint`  | ESLint               |

## Files

```text
src/app/app.ts                 shell, nav, local note
src/app/pages/overview/        sample counts and incident filter
src/app/pages/incidents/       three sample incidents
src/app/pages/on-call/         three sample on-call rows
src/app/pages/postmortems/     three sample postmortems
```

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com)

Incidents, on-call rows, and postmortems are fictional samples.
