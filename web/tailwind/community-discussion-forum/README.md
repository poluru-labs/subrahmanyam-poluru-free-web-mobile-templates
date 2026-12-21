# Commonroom — Community discussion forum

Fictional Austin board with eight sample threads, four moderator cards, three guideline notes, and drafts kept in the browser. Brand color **#281C59**.

## Screenshot

![community-discussion-forum full page preview](assets/images/tailwind-community-discussion-forum-full-page.png)

## Fonts

- **Roboto** — headings
- **Lato** — interface
- **Open Sans** — body

## Features

- Topic filters and search across the eight sample threads
- Bookmarks in `localStorage` when the browser allows it
- Draft replies built as page nodes; nothing is posted to a live forum
- Contact form stays in the browser; nothing is emailed
- Author footer with [polurus.com](https://polurus.com) and **mail.polurus@gmail.com**

## Preview locally

From the repository root:

```bash
python3 -m http.server 8080
```

Open: `http://127.0.0.1:8080/web/tailwind/community-discussion-forum/`

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page structure and sample threads |
| `assets/css/style.css` | Layout, brand tokens, components |
| `assets/js/script.js` | Filters, bookmarks, local drafts, contact |
| `assets/favicon.svg` | Brand icon |

## Author

**Subrahmanyam Poluru** — [https://polurus.com](https://polurus.com) · mail.polurus@gmail.com

Free for personal and commercial use. The threads, moderators, and drafts are fictional. Forms do not send email or publish a post.
