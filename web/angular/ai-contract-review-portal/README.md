# Clausewise — Contract review portal

Fictional Angular board with three sample contracts, three sample clauses, and three sample playbook rows. Brand color **#090088**.

Created by [Subrahmanyam Poluru](https://polurus.com).

## Preview

```bash
cd web/angular/ai-contract-review-portal
npm install
npm start
```

Open the URL the CLI prints (default [http://localhost:4200](http://localhost:4200)).

## Screens

| Path         | What it shows                                                      |
| ------------ | ------------------------------------------------------------------ |
| `/`          | Three sample contracts, stage filters, and counts that match lists |
| `/contracts` | The three sample contract rows                                     |
| `/clauses`   | Three sample clause rows                                           |
| `/playbook`  | Three sample playbook sections                                     |

Keep a contract note stays on this page. Nothing is sent.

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
src/app/pages/overview/        sample counts and contract filter
src/app/pages/contracts/       three sample contracts
src/app/pages/clauses/         three sample clauses
src/app/pages/playbook/        three sample playbook rows
```

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com)

Contracts, clauses, and playbook rows are fictional samples.
