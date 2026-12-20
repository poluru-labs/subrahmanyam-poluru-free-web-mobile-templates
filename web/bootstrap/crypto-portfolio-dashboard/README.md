# Coinspace — Crypto portfolio

A sample portfolio dashboard with four assets, a saved watchlist, and a local transaction journal.

## Screenshot

![crypto-portfolio-dashboard full page preview](assets/images/bootstrap-crypto-portfolio-dashboard-full-page.png)

## Run

Open `index.html` directly, or from the parent directory run:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000/crypto-portfolio-dashboard/`.

## Features

- Switch the sample chart periods
- Search the four sample assets and keep a watchlist in this browser
- Add local journal entries
- Export the journal as a CSV file

## Design

- Theme accent: `#d4f77d`
- Google Fonts: DM Sans, Plus Jakarta Sans, and Playfair Display
- Responsive HTML with keyboard focus states, native dialogs, and reduced-motion support
- CSS artwork and inline SVG icons; no stock images or icon CDN required
- Standalone folder with its own CSS and JavaScript. No package install or build step.

## Demo behavior

Names, prices, and holdings are fictional sample data. Journal entries stay in this browser and do not place a trade. Export saves a CSV file here. Nothing is sent to a wallet or exchange. Refreshing keeps saved entries when browser storage is available. Clear this site's storage to reset. Avoid entering real sensitive information. Google Fonts need internet access; system fonts provide an offline fallback.

Free for personal and commercial use.  
Author: Subrahmanyam Poluru · [polurus.com](https://polurus.com) · [mail.polurus@gmail.com](mailto:mail.polurus@gmail.com)
