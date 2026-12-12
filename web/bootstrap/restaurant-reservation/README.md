# Laurel

A seasonal kitchen page in Austin: menu, events, and a reservation form that stays in the browser.

## Screenshot

![restaurant-reservation full page preview](assets/images/bootstrap-restaurant-reservation-full-page.png)

## What the script does

- One scroll listener updates the nav shadow, the active section, and the back-to-top button.
- Menu chips and the search box hide dishes. Event chips hide the other nights.
- Guest count stays between 1 and 14. The date cannot be before today.
- Save draft stores the form in `lr-reserve-draft`. Submit clears that draft and says the table was not held.
- The footer email is not added to a list.
- Today’s hours row picks up `is-today`.

Brand color is `#659287`. Custom classes use the `lr-` prefix.

## Author

Subrahmanyam Poluru — https://polurus.com
