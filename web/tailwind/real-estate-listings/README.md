# Poluru Homes — Real estate listings

Fictional listings page with six sample homes. Brand color **#8FD14F**.

## Screenshot

![real-estate-listings full page preview](assets/images/tailwind-real-estate-listings-full-page.png)

## Brand

- Primary: `#8FD14F`
- Soft tint: `#eef8e8`
- Button text on primary: `#152118`
- Fonts: Roboto (headings), Lato (nav, labels), Open Sans (body)

## Preview

From the repository root:

```bash
python3 -m http.server 8080
```

Open: `http://127.0.0.1:8080/web/tailwind/real-estate-listings/`

## Features

- Sticky header with a mobile menu
- Hero search synced with listing filters
- Six sample homes (Buy / Rent / New build), saved hearts, and detail dialogs
- Three neighborhood notes and three sample agents
- Tour, listing, and contact notes kept in `localStorage`
- Footer with author **Subrahmanyam Poluru** and [portfolio](https://polurus.com)

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page structure and sample listings |
| `assets/css/style.css` | Layout for this page |
| `assets/js/script.js` | Filters, saved homes, local notes |

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com)

Free for personal and commercial use. Homes and prices are fictional. Forms keep notes in this browser and do not book a tour or send mail.
