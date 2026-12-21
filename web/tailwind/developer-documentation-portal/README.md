# Poluru DevDocs — Developer documentation portal

Fictional documentation layout with six sample guides, five sample endpoints, three SDK cards, three changelog notes, and a key note kept in the browser. Brand color **#1B4EF5**.

## Screenshot

![developer-documentation-portal full page preview](assets/images/tailwind-developer-documentation-portal-full-page.png)

## Fonts

- **Roboto** — headings
- **Lato** — interface
- **Open Sans** — body

## Features

- Category filters and search across the six sample guides
- Guide, SDK, and key-note dialogs built as page nodes
- Sample code copy uses the clipboard API when the browser allows it
- Key-note form stays in the browser; nothing is emailed and no API key is issued
- Author footer with [polurus.com](https://polurus.com) and **mail.polurus@gmail.com**

## Preview locally

From the repository root:

```bash
python3 -m http.server 8080
```

Open: `http://127.0.0.1:8080/web/tailwind/developer-documentation-portal/`

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page structure, sample guides, and endpoints |
| `assets/css/style.css` | Layout, brand tokens, components |
| `assets/js/script.js` | Filters, dialogs, copy, local key note |
| `assets/favicon.svg` | Brand icon |

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com) · mail.polurus@gmail.com

Free for personal and commercial use. The guides, endpoints, and SDK cards are fictional. Forms do not send email or issue an API key.
