# Chartsmith — Chart builder

Fictional Angular board with four sample charts, three sample datasets, and three sample embed rows. Brand color **#0D9488**.

Created by [Subrahmanyam Poluru](https://polurus.com).

## Preview

```bash
cd web/angular/ai-chart-builder
npm install
npm start
```

Open the URL the CLI prints (default [http://localhost:4200](http://localhost:4200)).

## Screens

| Path        | What it shows                                                |
| ----------- | ------------------------------------------------------------ |
| `/`         | Four sample charts, filters, and counts that match the lists |
| `/charts`   | The four sample chart tiles                                  |
| `/datasets` | Three sample datasets linked to those charts                 |
| `/sharing`  | Three sample embed rows                                      |

Keep a chart note stays on this page. Nothing is published and nothing is sent.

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
src/app/pages/overview/        sample counts and chart filter
src/app/pages/charts/          four sample charts
src/app/pages/datasets/        three sample datasets
src/app/pages/sharing/         three sample embed rows
```

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com)

Charts, datasets, and embed rows are fictional samples.
