# Forecasthub — Demand forecasting

Fictional Angular board with three sample forecasts, three sample SKUs, and three sample adjustments. Brand color **#17BEBB**.

Created by [Subrahmanyam Poluru](https://polurus.com).

## Preview

```bash
cd web/angular/ai-demand-forecasting
npm install
npm start
```

Open the URL the CLI prints (default [http://localhost:4200](http://localhost:4200)).

## Screens

| Path           | What it shows                                                       |
| -------------- | ------------------------------------------------------------------- |
| `/`            | Three sample forecasts, region filters, and counts that match lists |
| `/forecasts`   | The three sample forecast rows                                      |
| `/skus`        | Three sample SKU rows                                               |
| `/adjustments` | Three sample adjustments, one for each SKU                          |

Keep a forecast note stays on this page. Nothing is refreshed.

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
src/app/pages/overview/        sample counts and forecast filter
src/app/pages/forecasts/       three sample forecasts
src/app/pages/skus/            three sample SKUs
src/app/pages/adjustments/     three sample adjustments
```

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com)

Forecasts, SKUs, and adjustments are fictional samples.
