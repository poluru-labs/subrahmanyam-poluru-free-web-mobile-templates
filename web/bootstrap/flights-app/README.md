# Liberty Air — Flights

A Bootstrap 5 sample page with a search card, four fare cards, and three destination cards. Search and the note form stay on the page. Nothing is booked, checked in, or sent.

## Screenshot

![flights-app full page preview](assets/images/bootstrap-flights-app-full-page.png)

## Pages

| File | Description |
|---|---|
| `index.html` | Search fields, four sample fares, three destination cards, and a note form |

## Features

- Round trip, one way, and multi-city search fields
- From/to swap on the round-trip form
- Four sample fare cards
- Three destination cards
- Search submit says nothing was booked
- Note form says nothing was sent
- Sticky navbar and back-to-top control

## File Structure

```text
flights-app/
├── index.html
├── README.md
└── assets/
    ├── css/
    │   └── style.css
    └── js/
        └── script.js
```

## Getting Started

```bash
cd web/bootstrap/flights-app
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000).

## Author

**Subrahmanyam Poluru**

Website: https://polurus.com  
Email: mail.polurus@gmail.com
