# Poluru Care — Healthcare appointment portal

Fictional patient layout with six sample providers, two sample visits, and three location cards. Brand color **#30497D**.

## Screenshot

![healthcare-appointment-portal full page preview](assets/images/tailwind-healthcare-appointment-portal-full-page.png)

## Fonts

- **Roboto** — headings
- **Lato** — interface
- **Open Sans** — body

## Features

- Search and specialty filters across the six sample providers
- Two sample visits: annual wellness with Dr. Poluru and a video follow-up with Subbu, LMFT
- Three location cards
- Visit and location dialogs built as page nodes
- Local visit note stays in this browser; nothing is booked with a clinic
- Author footer with [polurus.com](https://polurus.com)

## Preview locally

From the repository root:

```bash
python3 -m http.server 8080
```

Open: `http://127.0.0.1:8080/web/tailwind/healthcare-appointment-portal/`

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page structure, sample providers, visits, and locations |
| `assets/css/style.css` | Portal layout and brand tokens |
| `assets/js/script.js` | Search, filters, visit notes, and mobile menu |

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com) · mail.polurus@gmail.com

Free for personal and commercial use. The providers, visits, and locations are fictional. This template is not a medical service. The local visit note does not book an appointment.
