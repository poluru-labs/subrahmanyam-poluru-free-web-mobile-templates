# Poluru Legal

Fictional case desk with five sample matters, three deadline rows, four board cards, and three client cards.

## Screenshot

![legal-case-management full page preview](assets/images/tailwind-legal-case-management-full-page.png)

## Preview

From the repository root:

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080/web/tailwind/legal-case-management/`

## Customize

- `index.html`: docket table, deadline list, board, and client cards.
- `assets/css/style.css`: dashboard layout; Google Fonts Roboto, Lato, and Open Sans.
- `assets/js/script.js`: search, filters, board move, dialogs, local matter note, and CSV export.
- Brand color: `#41A67E`. Supporting tint: `#e8f5ef`.

Each folder is self-contained. No install or build is required.

## Page behavior

The five matters, three clients, and four board cards are fictional. This template is not legal advice or a practice system. The matter note stays in localStorage. Advance moves a card on this page. Export keeps the docket table as a CSV in the browser. Nothing is filed with a court.

## Author

**Subrahmanyam Poluru** — [polurus.com](https://polurus.com) · mail.polurus@gmail.com

Free for personal and commercial use.
