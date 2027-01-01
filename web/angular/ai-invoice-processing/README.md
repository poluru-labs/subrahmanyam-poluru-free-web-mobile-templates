# Invoiceline — Invoice processing

Fictional Angular board with three sample invoices, three sample vendor rows, and three sample exceptions. Brand color **#1F2937**.

Created by [Subrahmanyam Poluru](https://polurus.com).

## Preview

```bash
cd web/angular/ai-invoice-processing
npm install
npm start
```

Open the URL the CLI prints (default [http://localhost:4200](http://localhost:4200)).

## Screens

| Path          | What it shows                                                       |
| ------------- | ------------------------------------------------------------------- |
| `/`           | Three sample invoices, match filters, and counts that match lists   |
| `/invoices`   | The three sample invoice rows                                       |
| `/vendors`    | Three sample vendor rows                                            |
| `/exceptions` | Three sample exception rows                                         |

Keep an invoice note stays on this page. Nothing is uploaded.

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
src/app/pages/overview/        sample counts and invoice filter
src/app/pages/invoices/        three sample invoices
src/app/pages/vendors/         three sample vendor rows
src/app/pages/exceptions/      three sample exceptions
```

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com)

Invoices, vendor rows, and exceptions are fictional samples.
