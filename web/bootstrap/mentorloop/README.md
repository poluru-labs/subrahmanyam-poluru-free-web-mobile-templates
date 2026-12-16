# MentorLoop

Bootstrap 5 pages for a mentorship directory. Prefix `mlp-`. Teal `#0F766E`, accent `#C2410C`, typeface Outfit.

## Screenshot

![mentorloop full page preview](assets/images/bootstrap-mentorloop-full-page.png)

## What the pages do

| File | What is on the page |
|---|---|
| `index.html` | Six mentor cards, six mentee cards, and zero sessions booked |
| `mentors.html` | Six mentor cards with search and skill filters |
| `mentees.html` | Six mentee cards with the same filters |
| `matching.html` | A wizard. Finish leaves the score as a dash and does not notify a mentor |
| `sessions.html` | A form that says nothing was booked. Confirm and remind do not send mail |
| `outcomes.html` | A form that keeps a draft in `localStorage` until submit clears it |
| `contact.html` | A form that says nobody was notified |
| `about.html` | Short notes about the template |
| `documentation.html` | Notes with a sticky section nav |

Request buttons toast the name and say that person was not notified. One scroll listener shows the back-to-top button.

## Run

```bash
cd web/bootstrap/mentorloop
python3 -m http.server 8000
```

## Author

**Subrahmanyam Poluru** — https://polurus.com · mail.polurus@gmail.com
