# Poluru Stock — Inventory management dashboard

Fictional warehouse layout with six sample SKUs, three warehouse cards, and three alert rows. Brand color **#161E54**.

## Screenshot

![inventory-management-dashboard full page preview](assets/images/tailwind-inventory-management-dashboard-full-page.png)

## Fonts

- **Roboto** — headings
- **Lato** — interface
- **Open Sans** — body

## Features

- Search and category filters across the six sample SKUs
- Four count cards for the sample table, low-stock rows, warehouses, and alerts
- Three warehouse cards and three alert rows
- SKU, warehouse, and restock dialogs built as page nodes
- Stock table kept as a CSV in this browser; nothing is sent
- Local restock note stays in this browser; nothing is ordered from a supplier
- Author footer with [polurus.com](https://polurus.com)

## Preview locally

From the repository root:

```bash
python3 -m http.server 8080
```

Open: `http://127.0.0.1:8080/web/tailwind/inventory-management-dashboard/`

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page structure, sample SKUs, warehouses, and alerts |
| `assets/css/style.css` | Dashboard layout and brand tokens |
| `assets/js/script.js` | Search, filters, chart period, restock notes, and CSV table |

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com) · mail.polurus@gmail.com

Free for personal and commercial use. The SKUs, warehouses, and alerts are fictional. This template is not a warehouse system. The local restock note does not create a purchase order.
