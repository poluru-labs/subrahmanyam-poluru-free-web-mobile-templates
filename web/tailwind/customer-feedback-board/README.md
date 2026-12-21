# Signaldesk — Customer feedback board

Fictional Austin layout with eight sample ideas, four team cards, three roadmap columns, and submissions kept in the browser. Brand color **#492828**.

## Screenshot

![customer-feedback-board full page preview](assets/images/tailwind-customer-feedback-board-full-page.png)

## Fonts

- **Roboto** — headings
- **Lato** — interface
- **Open Sans** — body

## Features

- Type filters and search across the eight sample ideas
- Bookmarks and one local tally per idea in `localStorage` when the browser allows it
- Submissions built as page nodes; nothing is sent to a product team
- Contact form stays in the browser; nothing is emailed
- Author footer with [polurus.com](https://polurus.com) and **mail.polurus@gmail.com**

## Preview locally

From the repository root:

```bash
python3 -m http.server 8080
```

Open: `http://127.0.0.1:8080/web/tailwind/customer-feedback-board/`

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page structure and sample ideas |
| `assets/css/style.css` | Layout, brand tokens, components |
| `assets/js/script.js` | Filters, bookmarks, tallies, local submissions |
| `assets/favicon.svg` | Brand icon |

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com) · mail.polurus@gmail.com

Free for personal and commercial use. The ideas, team cards, and submissions are fictional. Forms do not send email or post to a product team.
