# Pipeline — CRM & sales dashboard

A sample sales workspace with six deals, a searchable table, stage totals, and a local CSV export.

## Screenshot

![crm-sales-dashboard full page preview](assets/images/bootstrap-crm-sales-dashboard-full-page.png)

## Run

Open `index.html` directly, or from the parent directory run:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000/crm-sales-dashboard/`.

## Features

- Search and filter the six sample deals
- Create and advance deals in this browser
- Open pipeline, open-deal count, and won-deal count
- CSV export of the current deal list

## Design

- Theme accent: `#635bff`
- Google Fonts: DM Sans, Plus Jakarta Sans, and Playfair Display
- Responsive HTML with keyboard focus states, native dialogs, and reduced-motion support
- CSS artwork and inline SVG icons; no stock images or icon CDN required
- Standalone folder with its own CSS and JavaScript. No package install or build step.

## Demo behavior

Names and content are fictional. Adding or advancing a deal stays in this browser. Export saves a CSV file here. Nothing is sent to a CRM or mailbox. Refreshing keeps saved deals when browser storage is available. Clear this site's storage to reset. Avoid entering real sensitive information. Google Fonts need internet access; system fonts provide an offline fallback.

Free for personal and commercial use.  
Author: Subrahmanyam Poluru · [polurus.com](https://polurus.com) · [mail.polurus@gmail.com](mailto:mail.polurus@gmail.com)
