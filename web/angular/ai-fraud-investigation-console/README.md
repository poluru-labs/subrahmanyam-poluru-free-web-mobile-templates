# Shieldline — Fraud investigation console

Fictional Angular board with three sample cases, three sample signals, and three sample dispositions. Brand color **#991B1B**.

Created by [Subrahmanyam Poluru](https://polurus.com).

## Preview

```bash
cd web/angular/ai-fraud-investigation-console
npm install
npm start
```

Open the URL the CLI prints (default [http://localhost:4200](http://localhost:4200)).

## Screens

| Path            | What it shows                                                   |
| --------------- | --------------------------------------------------------------- |
| `/`             | Three sample cases, status filters, and counts that match lists |
| `/cases`        | The three sample case rows                                      |
| `/signals`      | Three sample signal rows                                        |
| `/dispositions` | Three sample disposition rows                                   |

Keep a case note stays on this page. Nothing is opened.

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
src/app/pages/overview/        sample counts and case filter
src/app/pages/cases/           three sample cases
src/app/pages/signals/         three sample signals
src/app/pages/dispositions/    three sample dispositions
```

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com)

Cases, signals, and dispositions are fictional samples.
