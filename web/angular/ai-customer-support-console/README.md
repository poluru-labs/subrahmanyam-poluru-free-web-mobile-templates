# Helpline — Customer support console

Fictional Angular board with three sample tickets, three sample teams, and three sample status rows. Brand color **#0284C7**.

Created by [Subrahmanyam Poluru](https://polurus.com).

## Preview

```bash
cd web/angular/ai-customer-support-console
npm install
npm start
```

Open the URL the CLI prints (default [http://localhost:4200](http://localhost:4200)).

## Screens

| Path            | What it shows                                                     |
| --------------- | ----------------------------------------------------------------- |
| `/`             | Three sample tickets, status filters, and counts that match lists |
| `/tickets`      | The three sample ticket rows                                      |
| `/teams`        | Three sample teams, each with one ticket on this board            |
| `/satisfaction` | Three sample status rows counted from those tickets               |

Keep a ticket note stays on this page. Nothing is assigned.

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
src/app/pages/overview/        sample counts and ticket filter
src/app/pages/tickets/         three sample tickets
src/app/pages/teams/           three sample teams
src/app/pages/satisfaction/    three sample status rows
```

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com)

Tickets, teams, and status rows are fictional samples.
