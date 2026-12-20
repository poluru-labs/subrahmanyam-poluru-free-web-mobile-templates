# Unfold 2027 — Event & conference

A sample conference page with three speaker cards, eight sessions, and three pass cards.

## Screenshot

![event-conference full page preview](assets/images/bootstrap-event-conference-full-page.png)

## Run

Open `index.html` directly, or from the parent directory run:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000/event-conference/`.

## Features

- Two-day schedule with eight sample sessions and a saved agenda in this browser
- Three speaker profile dialogs
- Three pass cards and quantity totals
- Local pass note that does not charge or register anyone

## Design

- Theme accent: `#ef603a`
- Google Fonts: DM Sans, Plus Jakarta Sans, and Playfair Display
- Responsive HTML with keyboard focus states, native dialogs, and reduced-motion support
- CSS artwork and inline SVG icons; no stock images or icon CDN required
- Standalone folder with its own CSS and JavaScript. No package install or build step.

## Demo behavior

Names, venue, and prices are fictional. Saving a session or a pass note stays in this browser. No payment is collected and no event registration is made. Refreshing keeps saved notes when browser storage is available. Clear this site's storage to reset. Avoid entering real sensitive information. Google Fonts need internet access; system fonts provide an offline fallback.

Free for personal and commercial use.  
Author: Subrahmanyam Poluru · [polurus.com](https://polurus.com) · [mail.polurus@gmail.com](mailto:mail.polurus@gmail.com)
