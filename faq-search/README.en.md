# FAQ search

Free standalone snippet: a search box that filters a list of FAQs (expandable accordion) loaded from JSON in real time. No dependencies, no build step: HTML + a minimal CSS + vanilla JavaScript.

[Versione italiana](README.md)

## Quick start

You need a static server (opening `index.html` with a double click won't work, browsers block JSON loading over `file://`):

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

In production just upload the folder to any static hosting (GitHub Pages, Netlify, etc.).

## Customization

Everything is configured without touching the "internal" code:

1. **Texts and metadata** — replace the `[...]` placeholders in `index.html` (title, description, logo, footer links, analytics).
2. **Content and behavior** — edit only `js/config.js`:
   - `dataUrl`: path to your JSON (array of `{ "question": "...", "answer": "..." }` objects);
   - `searchFields`: fields to search (contains match, case/accent-insensitive);
   - `apiUrl` / `apiHeaders`: see below;
   - `maxResults`: maximum number of FAQs shown (0 = unlimited);
   - `debounceMs`.
3. **Data** — replace `data/faq-demo.json` with your own FAQs, keeping the field names used in `config.js`. Each FAQ is a native `<details>` element: keyboard-accessible and works without JavaScript.
4. **Look and feel** — colors, font and sizes are changed via the CSS variables at the top of `css/style.css` (`:root`).

## Private content: use the API

In static mode the JSON is downloadable by anyone: fine only for **public content**. For internal FAQs or personal data, never ship them to the browser: set `apiUrl` in `js/config.js` (e.g. `/api/faq?q=`) pointing to a server-side endpoint that returns only the matching FAQs, never the full dataset — optionally with `apiHeaders` (e.g. `Authorization`) for a per-deployment token. See "Data security" below.

## Data security

- Static = public by definition (obfuscating the file is not enough).
- Private/personal content → server-side API only, returning only the matching FAQs and only the fields needed (data minimization, GDPR-friendly).
- Hygiene for the static case: `robots.txt` already disallows `/data/` from indexing; `index.html` includes a commented `noindex` meta tag.

## Structure

- `index.html` — page and text placeholders
- `js/config.js` — **the only configuration file**
- `js/main.js` — filter logic (do not edit)
- `css/style.css` — minimal style, CSS variables in `:root`
- `data/faq-demo.json` — 39 demo FAQs (`[FAQ_DOMANDA_xx]` / `[FAQ_RISPOSTA_xx]`)
- `img/logo-placeholder.svg` — placeholder logo
- `robots.txt` — keeps `/data/` out of search engines
