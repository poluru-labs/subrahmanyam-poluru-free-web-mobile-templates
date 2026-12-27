# Reviewkit — Code review console

Fictional Angular board with three sample reviews, three sample repositories, and three sample metric rows. Brand color **#0369A1**.

Created by [Subrahmanyam Poluru](https://polurus.com).

## Preview

```bash
cd web/angular/ai-code-review-console
npm install
npm start
```

Open the URL the CLI prints (default [http://localhost:4200](http://localhost:4200)).

## Screens

| Path            | What it shows                                                         |
| --------------- | --------------------------------------------------------------------- |
| `/`             | Three sample reviews, status filters, and counts that match the lists |
| `/reviews`      | The three sample review rows                                          |
| `/repositories` | Three sample repositories, each with one review on this board         |
| `/metrics`      | Three sample metric rows counted from those reviews                   |

Keep a review note stays on this page. Nothing is synced.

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
src/app/pages/overview/        sample counts and review filter
src/app/pages/reviews/         three sample reviews
src/app/pages/repositories/    three sample repositories
src/app/pages/metrics/         three sample metric rows
```

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com)

Reviews, repositories, and metric rows are fictional samples.
