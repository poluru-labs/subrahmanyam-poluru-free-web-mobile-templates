# Poluru Depot — Warehouse operations dashboard

Fictional warehouse page with four sample SKUs. Brand color **#6B011F**.

## Screenshot

![warehouse-operations-dashboard full page preview](assets/images/tailwind-warehouse-operations-dashboard-full-page.png)

## Brand

- Primary: `#6B011F`
- Soft tint: `#f5e8ec`
- Fonts: Roboto (headings), Lato (nav, labels), Open Sans (body)

## Preview

From the repository root:

```bash
python3 -m http.server 8080
```

Open: `http://127.0.0.1:8080/web/tailwind/warehouse-operations-dashboard/`

## Features

- Sidebar navigation for overview, inventory, orders, picking, and alerts
- Four sample SKUs, four sample orders, and three sample alerts
- Four sample pick-wave cards and four safety checks
- Wave notes, SKU notes, and a CSV kept in `localStorage`
- Footer with author **Subrahmanyam Poluru** and [portfolio](https://polurus.com)

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page structure and sample rows |
| `assets/css/style.css` | Layout for this page |
| `assets/js/script.js` | Filters, checks, local notes |

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com)

Free for personal and commercial use. SKUs and orders are fictional. Forms keep notes in this browser and do not create a purchase order or ship a wave.
