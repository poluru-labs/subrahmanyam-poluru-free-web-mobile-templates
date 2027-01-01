# Handbook — Knowledge base

Fictional Angular board with three sample articles, three sample category rows, and three sample search terms. Brand color **#4F46E5**.

Created by [Subrahmanyam Poluru](https://polurus.com).

## Preview

```bash
cd web/angular/ai-knowledge-base
npm install
npm start
```

Open the URL the CLI prints (default [http://localhost:4200](http://localhost:4200)).

## Screens

| Path          | What it shows                                       |
| ------------- | --------------------------------------------------- |
| `/`           | Three sample articles, category filters, and counts |
| `/articles`   | The three sample article rows                       |
| `/categories` | Three sample category rows                          |
| `/analytics`  | Three sample search terms                           |

Keep an article note stays on this page. Nothing is published.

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
src/app/pages/overview/        sample counts and article filter
src/app/pages/articles/        three sample articles
src/app/pages/categories/      three sample category rows
src/app/pages/analytics/       three sample search terms
```

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com)

Articles, category rows, and search terms are fictional samples.
