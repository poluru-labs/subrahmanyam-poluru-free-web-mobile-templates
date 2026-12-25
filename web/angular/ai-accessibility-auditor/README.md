# Clearpath — Accessibility auditor

Fictional Angular board with four sample WCAG findings, four sample pages, and three sample reports. Brand color **#FFA1C5**.

Created by [Subrahmanyam Poluru](https://polurus.com).

## Preview

```bash
cd web/angular/ai-accessibility-auditor
npm install
npm start
```

Open the URL the CLI prints (default [http://localhost:4200](http://localhost:4200)).

## Screens

| Path        | What it shows                                                  |
| ----------- | -------------------------------------------------------------- |
| `/`         | Four sample findings, filters, and counts that match the lists |
| `/findings` | The four sample WCAG rows                                      |
| `/pages`    | The four sample pages that own those findings                  |
| `/reports`  | Three sample report notes                                      |

Reset sample view returns to the overview. Nothing is sent from this board.

## Scripts

| Command         | Description          |
| --------------- | -------------------- |
| `npm start`     | Dev server           |
| `npm run build` | Production SSR build |
| `npm test`      | Unit tests           |
| `npm run lint`  | ESLint               |

## Files

```text
src/app/app.ts                 shell, nav, reset
src/app/pages/overview/        sample counts and finding filter
src/app/pages/findings/        four sample findings
src/app/pages/page-inventory/  four sample pages
src/app/pages/reports/         three sample reports
```

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com)

Findings, pages, and reports are fictional samples.
