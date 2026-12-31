# Interviewlab — Interview coach

Fictional Angular board with three sample sessions, three sample feedback rows, and three sample rubrics. Brand color **#B45309**.

Created by [Subrahmanyam Poluru](https://polurus.com).

## Preview

```bash
cd web/angular/ai-interview-coach
npm install
npm start
```

Open the URL the CLI prints (default [http://localhost:4200](http://localhost:4200)).

## Screens

| Path        | What it shows                                                     |
| ----------- | ----------------------------------------------------------------- |
| `/`         | Three sample sessions, role filters, and counts that match lists  |
| `/sessions` | The three sample session rows                                     |
| `/feedback` | Three sample feedback rows                                        |
| `/rubrics`  | Three sample rubric rows                                          |

Keep a session note stays on this page. Nothing is booked.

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
src/app/pages/overview/        sample counts and session filter
src/app/pages/sessions/        three sample sessions
src/app/pages/feedback/        three sample feedback rows
src/app/pages/rubrics/         three sample rubrics
```

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com)

Sessions, feedback rows, and rubrics are fictional samples.
