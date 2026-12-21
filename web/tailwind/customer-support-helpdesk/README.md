# CaseHarbor — Customer support helpdesk

Fictional Harbor SaaS layout with six sample conversations, three channel cards, three plan cards, and reply drafts kept in the browser. Brand color **#DE7272**.

## Screenshot

![customer-support-helpdesk full page preview](assets/images/tailwind-customer-support-helpdesk-full-page.png)

## Fonts

- **Roboto** — headings
- **Lato** — interface
- **Open Sans** — body

## Features

- Status filters and search across the six sample conversations
- Reply dialog built as page nodes; nothing is sent to a customer
- Assign notes stay on this page; no live ticket is assigned
- Workspace and contact forms stay in the browser; nothing is emailed
- Author footer with [polurus.com](https://polurus.com) and **mail.polurus@gmail.com**

## Preview locally

From the repository root:

```bash
python3 -m http.server 8080
```

Open: `http://127.0.0.1:8080/web/tailwind/customer-support-helpdesk/`

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page structure and sample conversations |
| `assets/css/style.css` | Layout, brand tokens, components |
| `assets/js/script.js` | Filters, reply dialog, local notes |
| `assets/favicon.svg` | Brand icon |

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com) · mail.polurus@gmail.com

Free for personal and commercial use. The conversations, channel cards, and plan cards are fictional. Forms do not send email or assign a live ticket.
