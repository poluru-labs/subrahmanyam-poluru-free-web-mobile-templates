# Labelwise — Dataset labeling platform

Fictional Angular board with three sample datasets, three sample queue rows, and three sample quality rows. Brand color **#72BAA9**.

Created by [Subrahmanyam Poluru](https://polurus.com).

## Preview

```bash
cd web/angular/ai-dataset-labeling-platform
npm install
npm start
```

Open the URL the CLI prints (default [http://localhost:4200](http://localhost:4200)).

## Screens

| Path        | What it shows                                                      |
| ----------- | ------------------------------------------------------------------ |
| `/`         | Three sample datasets, status filters, and counts that match lists |
| `/datasets` | The three sample dataset rows                                      |
| `/queue`    | Three sample queue rows                                            |
| `/quality`  | Three sample quality rows, one for each dataset                    |

Keep a labeling note stays on this page. Nothing is assigned.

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
src/app/pages/overview/        sample counts and dataset filter
src/app/pages/datasets/        three sample datasets
src/app/pages/queue/           three sample queue rows
src/app/pages/quality/         three sample quality rows
```

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com)

Datasets, queue rows, and quality rows are fictional samples.
