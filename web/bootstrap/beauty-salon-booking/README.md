# Sable Room — Beauty salon booking (Bootstrap 5)

Fictional Austin salon with eight sample services, three stylists, and a chair note kept in the browser. Brand color **#34A99D**.

## Screenshot

![beauty-salon-booking full page preview](assets/images/bootstrap-beauty-salon-booking-full-page.png)


## Fonts

- **Roboto** — headings
- **Lato** — UI / labels
- **Open Sans** — body

## Features

- Sticky navigation with a mobile menu
- Eight service cards with hair, color, skin, and nail filters
- Chair note with stylist choice, date, and eight sample times
- Visit notes stored in `localStorage`; nothing is booked or emailed
- Salon hours, three stylists, three sample reviews, FAQ, and contact
- Author footer with [polurus.com](https://polurus.com) and **mail.polurus@gmail.com**

## Preview locally

From the repository root:

```bash
python3 -m http.server 8080
```

Open: `http://127.0.0.1:8080/web/bootstrap/beauty-salon-booking/`

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page structure and content |
| `assets/css/style.css` | Layout, brand tokens, components |
| `assets/js/script.js` | Filters, slots, local chair notes, menu |
| `assets/favicon.svg` | Brand icon |

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com) · mail.polurus@gmail.com

Free for personal and commercial use. The salon, stylists, prices, and chair notes are fictional. Forms do not send email, hold a chair, or take payment.
