# Docline — Document assistant

Fictional Angular board with three sample documents, three sample reviews, and three sample templates. Brand color **#0F766E**.

Created by [Subrahmanyam Poluru](https://polurus.com).

## Preview

```bash
cd web/angular/ai-document-assistant
npm install
npm start
```

Open the URL the CLI prints (default [http://localhost:4200](http://localhost:4200)).

## Screens

| Path         | What it shows                                                       |
| ------------ | ------------------------------------------------------------------- |
| `/`          | Three sample documents, status filters, and counts that match lists |
| `/documents` | The three sample document rows                                      |
| `/reviews`   | Three sample reviews, one for each document                         |
| `/templates` | Three sample template rows                                          |

Keep a document note stays on this page. Nothing is uploaded.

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
src/app/pages/overview/        sample counts and document filter
src/app/pages/documents/       three sample documents
src/app/pages/reviews/         three sample reviews
src/app/pages/templates/       three sample templates
```

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com)

Documents, reviews, and templates are fictional samples.
