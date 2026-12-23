# BillHarbor — Invoice generator SaaS (Tailwind v4)

Fictional invoice layout with three sample invoices, one live editor, and three plan cards. Brand color **#363199**. Google Fonts **Roboto** (headings), **Lato** (UI), **Open Sans** (body).

## Screenshot

![invoice-generator-saas full page preview](assets/images/tailwind-invoice-generator-saas-full-page.png)

## Features

- Sticky navigation with mobile menu
- Live invoice editor: line items, tax, add/remove rows, auto totals
- Print the invoice panel in this browser; nothing is sent to a client
- Three sample invoices: INV-2026-041, INV-2026-040, and INV-2026-039
- Local signup and support notes stay in this browser; no account is created and nothing is sent
- Author footer with [polurus.com](https://polurus.com)

## Preview locally

From the repository root:

```bash
python3 -m http.server 8080
```

Open: `http://127.0.0.1:8080/web/tailwind/invoice-generator-saas/`

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page structure, sample invoices, editor, and plan cards |
| `assets/css/style.css` | Invoice panel, plans, toast, and print styles |
| `assets/js/script.js` | Totals, line items, print, and local notes |

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com) · mail.polurus@gmail.com

Free for personal and commercial use. The invoices and plan cards are fictional. This template does not process payments. The local notes do not create an account or send a message.
