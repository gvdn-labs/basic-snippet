# basic-snippet

A collection of **free web snippets**, ready to copy and customize. Each folder is a self-contained, vanilla snippet (HTML + CSS + JavaScript, no dependencies, no build step), meant to be embedded in any static site or published as a demo on GitHub Pages.

[Versione italiana](README.md)

## Included snippets

| Folder | What it does | Docs |
|---|---|---|
| [`tool-search/`](tool-search/) | Real-time search over a JSON list (e.g. towns, codes, postal codes) with result highlighting | [README](tool-search/README.en.md) |
| [`faq-search/`](faq-search/) | Real-time filter of FAQs in an accordion, from a JSON dataset | [README](faq-search/README.en.md) |

## How to use a snippet

1. Pick the snippet folder.
2. Serve it with a static server (locally: `python3 -m http.server 8000`) or upload it to any static hosting: `fetch` does not work when opening the file over `file://`.
3. Customize: `[...]` placeholders in each snippet's `index.html`, options in `js/config.js`, data in `data/`, look via the CSS variables in `css/style.css`.

Each snippet ships its own README (ITA and ENG) with detailed instructions.

## Data security

Static snippets are meant for **public data**: any file served by the site is downloadable by anyone who knows its URL. For private or personal data, use API mode (`apiUrl` in `js/config.js`) with a server-side endpoint that returns only the results. See the "Data security" section in each snippet's README.

## Structure

- `tool-search/` — list search snippet
- `faq-search/` — FAQ filter snippet
- Each snippet is self-contained: to use one, just copy its folder.
