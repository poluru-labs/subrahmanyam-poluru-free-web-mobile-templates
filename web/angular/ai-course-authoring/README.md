# Courseline — Course authoring

Fictional Angular board with three sample courses, three sample modules, and three sample schedule rows. Brand color **#2563EB**.

Created by [Subrahmanyam Poluru](https://polurus.com).

## Preview

```bash
cd web/angular/ai-course-authoring
npm install
npm start
```

Open the URL the CLI prints (default [http://localhost:4200](http://localhost:4200)).

## Screens

| Path       | What it shows                                                    |
| ---------- | ---------------------------------------------------------------- |
| `/`        | Three sample courses, stage filters, and counts that match lists |
| `/courses` | The three sample course rows                                     |
| `/modules` | Three sample modules, one for each course                        |
| `/publish` | Three sample schedule rows                                       |

Keep a course note stays on this page. Nothing is published.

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
src/app/pages/overview/        sample counts and course filter
src/app/pages/courses/         three sample courses
src/app/pages/modules/         three sample modules
src/app/pages/publish/         three sample schedule rows
```

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com)

Courses, modules, and schedule rows are fictional samples.
