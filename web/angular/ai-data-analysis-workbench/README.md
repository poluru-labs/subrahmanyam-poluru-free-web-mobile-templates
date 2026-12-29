# Metriclab — Data analysis workbench

Fictional Angular board with three sample datasets, three sample reports, and three sample notebooks. Brand color **#1E3A8A**.

Created by [Subrahmanyam Poluru](https://polurus.com).

## Preview

```bash
cd web/angular/ai-data-analysis-workbench
npm install
npm start
```

Open the URL the CLI prints (default [http://localhost:4200](http://localhost:4200)).

## Screens

| Path         | What it shows                                                      |
| ------------ | ------------------------------------------------------------------ |
| `/`          | Three sample datasets, source filters, and counts that match lists |
| `/datasets`  | The three sample dataset rows                                      |
| `/reports`   | Three sample report rows                                           |
| `/notebooks` | Three sample notebook rows                                         |

Keep an analysis note stays on this page. Nothing is run.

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
src/app/pages/reports/         three sample reports
src/app/pages/notebooks/       three sample notebooks
```

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com)

Datasets, reports, and notebooks are fictional samples.
