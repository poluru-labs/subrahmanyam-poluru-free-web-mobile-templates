# BookHarbor — Online bookstore (Tailwind v4)

Fictional bookstore page with nine sample titles. Brand color **#007DCC**.

## Screenshot

![online-bookstore full page preview](assets/images/tailwind-online-bookstore-full-page.png)

## Fonts

- **Roboto** — headings
- **Lato** — UI / labels
- **Open Sans** — body

## Features

- Sticky utility bar and navigation with a mobile menu
- Hero search that scrolls to the catalog
- Genre filters (All, Fiction, Nonfiction, Kids) and live search
- Wishlist and cart kept in `localStorage`
- Events, FAQ, contact, and signup notes kept in this browser
- Author footer with [polurus.com](https://polurus.com) and **mail.polurus@gmail.com**

## Preview locally

From the repository root:

```bash
python3 -m http.server 8080
```

Open: `http://127.0.0.1:8080/web/tailwind/online-bookstore/`

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page structure, Tailwind `@theme`, content |
| `assets/css/style.css` | Grid, toast, reveal, skip link |
| `assets/js/script.js` | Filters, cart, wishlist, local notes |
| `assets/favicon.svg` | Brand icon |

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com) · mail.polurus@gmail.com

Free for personal and commercial use. Titles and prices are fictional. Forms keep notes in this browser and do not send mail or take payment.
