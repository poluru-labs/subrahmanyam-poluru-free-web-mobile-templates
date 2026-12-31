# Stockline — Inventory

Fictional Angular board with three sample SKUs, three sample reorder rows, and three sample warehouses. Brand color **#0F4C5C**.

Created by [Subrahmanyam Poluru](https://polurus.com).

## Preview

```bash
cd web/angular/ai-inventory-optimization
npm install
npm start
```

Open the URL the CLI prints (default [http://localhost:4200](http://localhost:4200)).

## Screens

| Path          | What it shows                                                     |
| ------------- | ----------------------------------------------------------------- |
| `/`           | Three sample SKUs, status filters, and counts that match lists    |
| `/inventory`  | The three sample SKU rows                                         |
| `/reorder`    | Three sample reorder rows                                         |
| `/warehouses` | Three sample warehouse rows                                       |

Keep a stock note stays on this page. Nothing is optimized.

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
src/app/pages/overview/        sample counts and SKU filter
src/app/pages/inventory/       three sample SKUs
src/app/pages/reorder/         three sample reorder rows
src/app/pages/warehouses/      three sample warehouses
```

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com)

SKUs, reorder rows, and warehouses are fictional samples.
