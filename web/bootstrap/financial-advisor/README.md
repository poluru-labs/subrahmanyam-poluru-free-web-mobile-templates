# Poluru Wealth Partners

A Bootstrap 5 sample site with six services, six fictional advisors, eight articles, and five calculators. The contact form stays on the page. Nothing is booked or sent.

## Screenshot

![financial-advisor full page preview](assets/images/bootstrap-financial-advisor-full-page.png)

## Run

```sh
cd web/bootstrap/financial-advisor
python3 -m http.server 8000
```

Open http://localhost:8000. Pages use hash URLs, such as `#/home`. No package install or build is needed.

## Features

- Six service pages
- Six fictional advisor profiles
- Eight educational articles
- Five calculators with local scenario saving
- Charts and data tables
- CSV and print for calculator results
- Contact form that says nothing was sent or booked

## Technology

Bootstrap 5.3.3, Bootstrap Icons 1.11.3, and Chart.js 4.4.8 are bundled locally. Photograph notes are in `assets/images/CREDITS.md` where that file exists.

## Data

All people, firms, and records are fictional. No email, payment, or booking service is connected. Calculator outputs are illustrative USD estimates.

## Checks

```sh
node tests/calculations.cjs
node tests/integration.cjs
```

The integration test uses jsdom. Point to an existing install with `SITE_TEST_JSDOM=/absolute/path/to/jsdom node tests/integration.cjs` if needed.

### Calculation conventions

Nominal annual rate divided by 12, month-end contributions, and annual inflation. Savings goals use an annuity formula with a zero-rate branch. Education funds all study years at enrollment. Retirement uses an illustrative 4% income calculation. Loan payments use fixed-rate amortization with a zero-interest branch. Fees and taxes are excluded unless stated.

## Author

**Subrahmanyam Poluru**

Website: https://polurus.com  
Email: mail.polurus@gmail.com
