# Poluru Claims — Insurance claims portal

Fictional member layout with three sample claims, six sample guides, and three file-claim cards. Brand color **#077A7D**.

## Screenshot

![insurance-claims-portal full page preview](assets/images/tailwind-insurance-claims-portal-full-page.png)

## Fonts

- **Roboto** — headings
- **Lato** — interface
- **Open Sans** — body

## Features

- Search and status filters across the three sample claims
- Featured timeline for CLM-2026-1842
- Six sample guides
- Claim, guide, and local note dialogs built as page nodes
- Claims table kept as a CSV in this browser; nothing is sent
- Local claim note stays in this browser; nothing is filed with a carrier
- Author footer with [polurus.com](https://polurus.com)

## Preview locally

From the repository root:

```bash
python3 -m http.server 8080
```

Open: `http://127.0.0.1:8080/web/tailwind/insurance-claims-portal/`

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page structure, sample claims, guides, and file-claim cards |
| `assets/css/style.css` | Portal layout and brand tokens |
| `assets/js/script.js` | Search, filters, claim notes, CSV table, and mobile menu |

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com) · mail.polurus@gmail.com

Free for personal and commercial use. The claims, guides, and policy number are fictional. This template is not insurance coverage. The local claim note does not file a claim.
