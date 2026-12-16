# SecOps network dashboard

Bootstrap 5 pages for a sample security desk. Prefix `adm-nw-`. Primary `#F97300`, secondary `#F05941`, typeface Inter. Chart.js draws the sample traffic and threat charts.

## Screenshot

![modern-admin-network-dashboard full page preview](assets/images/bootstrap-modern-admin-network-dashboard-full-page.png)

## What the script does

- Overview counters on `index.html` are zero. The health meters are empty. No fleet is connected.
- Threat, traffic, endpoint, firewall, device, VPN, DNS, user, and report pages filter the rows already in the HTML.
- Export downloads the visible table as CSV when a table is on the page.
- Isolate, release, ping, assign, and report buttons toast that nothing was sent.
- New Incident opens a form built in the script. Submit says the title was not added to a queue.
- Settings stores the tenant fields in `localStorage` under `adm-nw-settings`.
- Press `/` to focus search. One scroll listener shows the back-to-top button.

## Run

```bash
cd web/bootstrap/modern-admin-network-dashboard
python3 -m http.server 8000
```

## Author

**Subrahmanyam Poluru** — https://polurus.com · mail.polurus@gmail.com
