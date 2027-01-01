# Campaignhq — Marketing campaigns

Fictional Angular board with three sample campaigns, three sample audience rows, and three sample performance rows. Brand color **#F97316**.

Created by [Subrahmanyam Poluru](https://polurus.com).

## Preview

```bash
cd web/angular/ai-marketing-campaign-manager
npm install
npm start
```

Open the URL the CLI prints (default [http://localhost:4200](http://localhost:4200)).

## Screens

| Path           | What it shows                                      |
| -------------- | -------------------------------------------------- |
| `/`            | Three sample campaigns, status filters, and counts |
| `/campaigns`   | The three sample campaign rows                     |
| `/audiences`   | Three sample audience rows                         |
| `/performance` | Three sample performance rows                      |

Keep a campaign note stays on this page. Nothing is launched.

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
src/app/pages/overview/        sample counts and campaign filter
src/app/pages/campaigns/       three sample campaigns
src/app/pages/audiences/       three sample audience rows
src/app/pages/performance/     three sample performance rows
```

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com)

Campaigns, audience rows, and performance rows are fictional samples.
