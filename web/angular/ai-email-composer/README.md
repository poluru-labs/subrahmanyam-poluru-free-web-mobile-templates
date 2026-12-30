# Inboxcraft — Email composer

Fictional Angular board with three sample campaigns, three sample drafts, and three sample delivery rows. Brand color **#1E40AF**.

Created by [Subrahmanyam Poluru](https://polurus.com).

## Preview

```bash
cd web/angular/ai-email-composer
npm install
npm start
```

Open the URL the CLI prints (default [http://localhost:4200](http://localhost:4200)).

## Screens

| Path         | What it shows                                                       |
| ------------ | ------------------------------------------------------------------- |
| `/`          | Three sample campaigns, status filters, and counts that match lists |
| `/campaigns` | The three sample campaign rows                                      |
| `/drafts`    | Three sample draft rows                                             |
| `/delivery`  | Three sample delivery rows                                          |

Keep a compose note stays on this page. Nothing is sent.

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
src/app/pages/drafts/          three sample drafts
src/app/pages/delivery/        three sample delivery rows
```

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com)

Campaigns, drafts, and delivery rows are fictional samples.
