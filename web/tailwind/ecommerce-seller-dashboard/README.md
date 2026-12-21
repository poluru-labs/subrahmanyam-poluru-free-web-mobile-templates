# Poluru Seller — Ecommerce seller dashboard

Fictional shop layout with three sample orders, four sample products, three sample customers, and tables kept on this page. Brand color **#1B4EF5**.

## Screenshot

![ecommerce-seller-dashboard full page preview](assets/images/tailwind-ecommerce-seller-dashboard-full-page.png)

## Fonts

- **Roboto** — headings
- **Lato** — interface
- **Open Sans** — body

## Features

- Category filters and search across the four sample products
- Sample month bars that change with the period select
- Order dialogs built as page nodes
- Local table copy stays in this browser; nothing is sent to a live store
- Author footer with [polurus.com](https://polurus.com) and **mail.polurus@gmail.com**

## Preview locally

From the repository root:

```bash
python3 -m http.server 8080
```

Open: `http://127.0.0.1:8080/web/tailwind/ecommerce-seller-dashboard/`

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page structure, sample orders, products, and customers |
| `assets/css/style.css` | Layout, brand tokens, components |
| `assets/js/script.js` | Filters, chart bars, order notes, local table copy |
| `assets/favicon.svg` | Brand icon |

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com) · mail.polurus@gmail.com

Free for personal and commercial use. The orders, products, and customers are fictional. The table copy does not connect to a live store.
