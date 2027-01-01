# Mealgrid — Meal planner

Fictional Angular board with three sample menus, three sample recipe rows, and three sample shopping rows. Brand color **#65A30D**.

Created by [Subrahmanyam Poluru](https://polurus.com).

## Preview

```bash
cd web/angular/ai-meal-planner
npm install
npm start
```

Open the URL the CLI prints (default [http://localhost:4200](http://localhost:4200)).

## Screens

| Path        | What it shows                                 |
| ----------- | --------------------------------------------- |
| `/`         | Three sample menus, day filters, and counts   |
| `/menus`    | The three sample menu rows                    |
| `/recipes`  | Three sample recipe rows                      |
| `/shopping` | Three sample shopping rows                    |

Keep a menu note stays on this page. Nothing is planned.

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
src/app/pages/overview/        sample counts and menu filter
src/app/pages/menus/           three sample menus
src/app/pages/recipes/         three sample recipe rows
src/app/pages/shopping/        three sample shopping rows
```

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com)

Menus, recipe rows, and shopping rows are fictional samples.
