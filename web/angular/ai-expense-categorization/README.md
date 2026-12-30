# Spendsort — Expense categorization

Fictional Angular board with three sample expenses, three sample categories, and three sample policy rows. Brand color **#CA8A04**.

Created by [Subrahmanyam Poluru](https://polurus.com).

## Preview

```bash
cd web/angular/ai-expense-categorization
npm install
npm start
```

Open the URL the CLI prints (default [http://localhost:4200](http://localhost:4200)).

## Screens

| Path          | What it shows                                                        |
| ------------- | -------------------------------------------------------------------- |
| `/`           | Three sample expenses, category filters, and counts that match lists |
| `/expenses`   | The three sample expense rows                                        |
| `/categories` | Three sample category rows                                           |
| `/policies`   | Three sample policy rows                                             |

Keep an expense note stays on this page. Nothing is imported.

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
src/app/pages/overview/        sample counts and expense filter
src/app/pages/expenses/        three sample expenses
src/app/pages/categories/      three sample categories
src/app/pages/policies/        three sample policy rows
```

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com)

Expenses, categories, and policy rows are fictional samples.
