# Folio — Job application tracker

Fictional search desk with six sample roles, four follow-up dates, and four stage columns. Brand color **#E94560**. Fonts: Roboto and Lato.

## Screenshot

![job-application-tracker full page preview](assets/images/tailwind-job-application-tracker-full-page.png)

## Features

- Search and stage filters across the six sample roles
- Five open roles and one passed role on the sample board
- Four follow-up dates
- Board cards and follow-up rows built as page nodes
- Added roles stay in this browser; nothing is sent
- Restore sample clears local roles
- Author footer with [polurus.com](https://polurus.com)

## Preview locally

From the repository root:

```bash
python3 -m http.server 8080
```

Open: `http://127.0.0.1:8080/web/tailwind/job-application-tracker/`

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page structure, sample desk, and add form |
| `assets/css/style.css` | Focus, motion, and form validation |
| `assets/js/script.js` | Board, filters, follow-ups, and local roles |

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com) · mail.polurus@gmail.com

Free for personal and commercial use. The companies, dates, and stages are fictional. This template is not a job board. Added roles stay in this browser and do not submit an application.
