# Tool search

Free standalone snippet: a search box that filters a list (JSON) and shows results in real time. No dependencies, no build step: HTML + a minimal CSS + vanilla JavaScript.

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

1. **Texts and metadata** — replace the `[...]` placeholders in `index.html` (title, instructions, logo, cover, footer links, analytics).
2. **Fields and behavior** — edit only `js/config.js`:
   - `dataUrl`: path to your JSON (array of objects);
   - `searchFields`: fields to search (prefix match, case/accent-insensitive);
   - `primaryField`: field used as the result title, with the match highlighted;
   - `accentField`: field shown in the title with the accent color (optional);
   - `resultFields`: fields shown under the title;
   - `maxResults`, `debounceMs`.
3. **Data** — replace `data/dati-demo.json` with your own records, using the same field names as in `config.js`. The `dati-demo-*.json` files are just examples.
4. **Look and feel** — colors, font and sizes are changed via the CSS variables at the top of `css/style.css` (`:root`).

## Private data: use the API

In static mode the JSON is downloadable by anyone: fine only for **public data**. For private or personal data, never ship them to the browser: set `apiUrl` in `js/config.js` (e.g. `/api/ricerca?q=`) pointing to a server-side endpoint that returns only the query results, never the full dataset — optionally with `apiHeaders` (e.g. `Authorization`) for a per-deployment token. See "Data security" below.

## Data security

- Static = public by definition (obfuscating the file is not enough).
- Private/personal data → server-side API only, returning only the matches and only the fields needed (data minimization, GDPR-friendly).
- Hygiene for the static case: `robots.txt` already disallows `/data/` from indexing; `index.html` includes a commented `noindex` meta tag.

## Structure

- `index.html` — page and text placeholders
- `js/config.js` — **the only configuration file**
- `js/main.js` — search logic (do not edit)
- `css/style.css` — minimal style, CSS variables in `:root`
- `data/` — demo datasets (`dati-demo.json` is the default one)
- `img/` — placeholder logo and cover (SVG)
- `robots.txt` — keeps `/data/` out of search engines
