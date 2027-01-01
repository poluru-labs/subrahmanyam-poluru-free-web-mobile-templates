# Linguapath — Language tutor

Fictional Angular board with three sample lessons, three sample learner rows, and three sample progress rows. Brand color **#16A34A**.

Created by [Subrahmanyam Poluru](https://polurus.com).

## Preview

```bash
cd web/angular/ai-language-tutor
npm install
npm start
```

Open the URL the CLI prints (default [http://localhost:4200](http://localhost:4200)).

## Screens

| Path        | What it shows                                   |
| ----------- | ----------------------------------------------- |
| `/`         | Three sample lessons, level filters, and counts |
| `/lessons`  | The three sample lesson rows                    |
| `/learners` | Three sample learner rows                       |
| `/progress` | Three sample progress rows                      |

Keep a lesson note stays on this page. Nothing is added.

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
src/app/pages/overview/        sample counts and lesson filter
src/app/pages/lessons/         three sample lessons
src/app/pages/learners/        three sample learner rows
src/app/pages/progress/        three sample progress rows
```

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com)

Lessons, learner rows, and progress rows are fictional samples.
