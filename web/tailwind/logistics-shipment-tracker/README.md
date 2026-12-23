# Poluru Track — Logistics shipment tracker

Fictional shipment desk with five sample tracking rows, three hub cards, six sample guides, and a local shipment note.

## Screenshot

![logistics-shipment-tracker full page preview](assets/images/tailwind-logistics-shipment-tracker-full-page.png)

## Brand

- Primary: `#0046FF`
- Soft tint: `#e8efff`
- Fonts: Roboto (headings), Lato (nav, labels), Open Sans (body)

## Preview

From the repository root:

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080/web/tailwind/logistics-shipment-tracker/`

## Features

- Sticky header with mobile menu
- Board search synced with the shipment table
- Five sample shipments with status filters and CSV export
- Three sample hub cards
- Six sample guides and a local shipment note
- Footer with author **Subrahmanyam Poluru** and [portfolio](https://polurus.com)

## Page behavior

Shipments, carriers, and dates are fictional. The shipment note stays in localStorage. Export keeps the table as a CSV in the browser. Nothing is booked with a carrier.

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com)
