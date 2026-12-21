# Subbu Balance — Budget planner dashboard

Fictional personal desk for Subra Poluru. Four sample balances, twelve month bars, two budget rows, and three sample transactions. Brand color **#147d69**.

## Screenshot

![budget-planner-dashboard full page preview](assets/images/tailwind-budget-planner-dashboard-full-page.png)

## Fonts

- **Roboto** — headings and figures
- **Open Sans** — body and interface

## Features

- Sidebar with Overview and Activity
- Four sample balance cards
- Twelve sample month bars and a 68% budget ring
- Three sample transactions
- Save CSV writes the visible figures in this browser; nothing is sent
- Author footer with [polurus.com](https://polurus.com) and **mail.polurus@gmail.com**

## Preview locally

From the repository root:

```bash
python3 -m http.server 8080
```

Open: `http://127.0.0.1:8080/web/tailwind/budget-planner-dashboard/`

## Files

| File | Purpose |
|------|---------|
| `index.html` | Desk layout and sample figures |
| `assets/css/style.css` | Layout, brand tokens, components |
| `assets/js/script.js` | Date label and local CSV save |

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com) · mail.polurus@gmail.com

Free for personal and commercial use. The balances, merchants, and transactions are fictional. Save CSV does not send a report or move money.
