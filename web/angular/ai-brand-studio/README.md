# Brandmark — Brand studio

Fictional Angular board with four sample assets, four sample guideline sections, and three sample approval rows. Brand color **#6D28D9**.

Created by [Subrahmanyam Poluru](https://polurus.com).

## Preview

```bash
cd web/angular/ai-brand-studio
npm install
npm start
```

Open the URL the CLI prints (default [http://localhost:4200](http://localhost:4200)).

## Screens

| Path          | What it shows                                                |
| ------------- | ------------------------------------------------------------ |
| `/`           | Four sample assets, filters, and counts that match the lists |
| `/assets`     | The four sample asset tiles                                  |
| `/guidelines` | Four sample guideline sections                               |
| `/approvals`  | Three sample approval rows                                   |

Keep an asset CSV saves the four sample assets on this device. Nothing is sent.

## Scripts

| Command         | Description          |
| --------------- | -------------------- |
| `npm start`     | Dev server           |
| `npm run build` | Production SSR build |
| `npm test`      | Unit tests           |
| `npm run lint`  | ESLint               |

## Files

```text
src/app/app.ts                 shell, nav, local CSV
src/app/pages/overview/        sample counts and asset filter
src/app/pages/assets/          four sample assets
src/app/pages/guidelines/      four sample guideline sections
src/app/pages/approvals/       three sample approval rows
```

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com)

Assets, guidelines, and approval rows are fictional samples.
