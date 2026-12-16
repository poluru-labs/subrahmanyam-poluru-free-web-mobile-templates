# ShopRaja admin dashboard

One Bootstrap 5 page for a sample store. Prefix `ftl-`. Primary `#D90000`, secondary `#007DCC`, typeface Inter. Chart.js draws the sample sales and traffic charts.

## Screenshot

![modern-admin-dashboard full page preview](assets/images/bootstrap-modern-admin-dashboard-full-page.png)

## What the page does

- The orders table has five rows. Search and status filters hide rows, and the count line follows what is visible.
- Export downloads those visible rows as `shopraja-orders.csv`.
- Mark shipped changes the badge on the row. Nothing leaves a warehouse.
- Restock changes the sample quantity on the row. Nothing is ordered.
- Add product checks the form and says the name was not added to a catalog.
- Copy puts the order id on the clipboard.
- Compact density is stored in `localStorage` under `ftl-compact-density`.
- One scroll listener updates the sidebar section and the back-to-top button.
- Press `/` to focus search. The revenue, chart, and product list are sample figures. This page charges nothing.

## Run

```bash
cd web/bootstrap/modern-admin-dashboard
python3 -m http.server 8000
```

## Author

**Subrahmanyam Poluru** — https://polurus.com · mail.spoluru@gmail.com
