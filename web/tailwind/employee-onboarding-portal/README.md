# Poluru Onboard

Fictional employee onboarding layout with six sample checklist items, six resource cards, three team cards, four timeline notes, and an HR note kept in the browser.

## Screenshot

![employee-onboarding-portal full page preview](assets/images/tailwind-employee-onboarding-portal-full-page.png)

## Preview

From the repository root:

```bash
python3 -m http.server 8080
```

Open `http://127.0.0.1:8080/web/tailwind/employee-onboarding-portal/`

## What the page includes

- Six sample checklist items. Marks stay in this browser when storage allows it.
- Six sample resource cards with category filters and search.
- Three sample team cards. A contact note stays on this page.
- Four sample timeline notes.
- An HR note form. Nothing is emailed, and no HR system is connected.

## Files

- `index.html`: sample checklist, resources, team cards, and timeline.
- `assets/css/style.css`: layout and onboarding styling.
- `assets/js/script.js`: checklist marks, search, dialogs, and the local HR note.
- Brand color: `#FF8C00`. Supporting tint: `#fff4e8`.

Fonts load from Google Fonts. The hero image loads from Unsplash when online.

## Author

**Subrahmanyam Poluru**

Website: https://polurus.com  
Email: mail.polurus@gmail.com
