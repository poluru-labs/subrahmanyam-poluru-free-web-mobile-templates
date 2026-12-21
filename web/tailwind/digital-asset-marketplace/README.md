# Poluru Assets — Digital asset marketplace

Fictional marketplace layout with six sample assets, three creator cards, three plan cards, and a cart kept in the browser. Brand color **#E87F24**.

## Screenshot

![digital-asset-marketplace full page preview](assets/images/tailwind-digital-asset-marketplace-full-page.png)

## Fonts

- **Roboto** — headings
- **Lato** — interface
- **Open Sans** — body

## Features

- Category filters and search across the six sample assets
- Favorites and cart stay in `localStorage` when the browser allows it
- Listing, shop, cart, and seller-note dialogs built as page nodes
- Seller-note form stays in the browser; nothing is emailed, charged, or downloaded
- Author footer with [polurus.com](https://polurus.com) and **mail.polurus@gmail.com**

## Preview locally

From the repository root:

```bash
python3 -m http.server 8080
```

Open: `http://127.0.0.1:8080/web/tailwind/digital-asset-marketplace/`

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page structure, sample assets, and plan cards |
| `assets/css/style.css` | Layout, brand tokens, components |
| `assets/js/script.js` | Filters, favorites, cart, local notes |
| `assets/favicon.svg` | Brand icon |

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com) · mail.polurus@gmail.com

Free for personal and commercial use. The assets, creator cards, and prices are fictional. Forms do not send email, take payment, or download a file.
