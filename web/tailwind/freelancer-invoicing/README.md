# Subra Studio — Freelancer invoicing

Fictional invoicing desk with three sample invoices, three sample projects, and four stat cards. Brand color **#8c4269**.

## Screenshot

![freelancer-invoicing full page preview](assets/images/tailwind-freelancer-invoicing-full-page.png)

## Fonts

- **Roboto** — headings
- **Open Sans** — body

## Features

- Three sample invoices: INV-024, INV-025, and INV-026
- Three sample project rows for Poluru, Subbu, and Subra
- Twelve sample monthly bars
- Export keeps a CSV of the invoice table in this browser; nothing is sent to a client
- Author footer with [polurus.com](https://polurus.com)

## Preview locally

From the repository root:

```bash
python3 -m http.server 8080
```

Open: `http://127.0.0.1:8080/web/tailwind/freelancer-invoicing/`

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page structure, sample invoices, and project rows |
| `assets/css/style.css` | Dashboard layout and brand tokens |
| `assets/js/script.js` | Local CSV of the invoice table |

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com) · mail.polurus@gmail.com

Free for personal and commercial use. The invoices and projects are fictional. The CSV stays in this browser.
