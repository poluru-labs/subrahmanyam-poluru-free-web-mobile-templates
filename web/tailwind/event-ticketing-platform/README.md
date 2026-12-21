# Poluru Tickets

Fictional event ticketing layout with six sample events, three venue cards, three sample steps, and a cart kept in the browser.

## Screenshot

![event-ticketing-platform full page preview](assets/images/tailwind-event-ticketing-platform-full-page.png)

## Preview

From the repository root:

```bash
python3 -m http.server 8080
```

Open `http://127.0.0.1:8080/web/tailwind/event-ticketing-platform/`

## What the page includes

- Six sample events with category filters, search, and favorites.
- Three sample venue cards.
- A local cart. Adding an event updates the count in this browser. Nothing is charged, and no ticket is issued.
- An organizer note form. The note stays on this page.

## Files

- `index.html`: sample events, venues, and organizer note.
- `assets/css/style.css`: layout and ticketing styling.
- `assets/js/script.js`: search, favorites, cart, dialogs, and the local note.
- Brand color: `#BD114A`. Supporting tint: `#fceef3`.

Fonts load from Google Fonts. Event photos load from Unsplash when online.

## Author

**Subrahmanyam Poluru**

Website: https://polurus.com  
Email: mail.polurus@gmail.com
