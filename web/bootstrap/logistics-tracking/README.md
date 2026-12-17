# Wayline

A Bootstrap 5 load board. Prefix `lt-`. Brand `#C4DFDF`, ink `#2A5C5C`.

## Screenshot

![logistics-tracking full page preview](assets/images/bootstrap-logistics-tracking-full-page.png)

## What the page does

- The table has six loads. Search and status hide rows and update the count.
- Track writes the timeline as text nodes for `WL-884021`, `WL-883902`, and `WL-883771`.
- Export downloads the visible rows as `wayline-loads.csv`.
- The contact form says dispatch was not notified. Nothing is stored.
- One scroll listener marks the nav.

## Run

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080/web/bootstrap/logistics-tracking/`

## Author

**Subrahmanyam Poluru** — https://polurus.com · mail.polurus@gmail.com
