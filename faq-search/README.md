# FAQ search

Snippet gratuito e standalone: una casella di ricerca che filtra in tempo reale un elenco di FAQ (accordion apribile) caricato da JSON. Nessuna dipendenza, nessun build: HTML + un CSS minimal + JavaScript vanilla.

[English version](README.en.md)

## Avvio rapido

Serve un server statico (aprire `index.html` con doppio click non funziona, il browser blocca il caricamento del JSON):

```bash
python3 -m http.server 8000
# poi aprire http://localhost:8000
```

In produzione basta caricare la cartella su qualsiasi hosting di file statici (GitHub Pages, Netlify, ecc.).

## Personalizzazione

Tutto si configura senza toccare il codice "interno":

1. **Testi e metadati** — sostituire i segnaposto `[...]` in `index.html` (titolo, descrizione, logo, link footer, analytics).
2. **Contenuti e comportamento** — modificare solo `js/config.js`:
   - `dataUrl`: percorso del tuo JSON (array di oggetti `{ "question": "...", "answer": "..." }`);
   - `searchFields`: campi su cui cercare (match "contiene", case/accent-insensitive);
   - `apiUrl` / `apiHeaders`: vedi sotto;
   - `maxResults`: numero massimo di FAQ mostrate (0 = illimitate);
   - `debounceMs`.
3. **Dati** — sostituire `data/faq-demo.json` con le proprie FAQ, mantenendo i nomi dei campi di `config.js`. Ogni FAQ è un `<details>` nativo: apribile da tastiera e senza JavaScript.
4. **Aspetto** — colori, font e dimensioni si cambiano dalle variabili CSS in cima a `css/style.css` (`:root`).

## Contenuti privati: usare l'API

In modalità statica il JSON è scaricabile da chiunque: va bene solo per **contenuti pubblici**. Per FAQ interne o con dati personali non shipparli nel browser: imposta `apiUrl` in `js/config.js` (es. `/api/faq?q=`) verso un endpoint server-side che restituisce solo le FAQ corrispondenti, mai il dataset completo, eventualmente con `apiHeaders` (es. `Authorization`) per un token per-deployment. Vedi la sezione "Sicurezza dei dati" più sotto.

## Sicurezza dei dati

- Statico = pubblico per definizione (offuscare il file non basta).
- Contenuti privati/personali → solo via API server-side, con restituzione delle sole FAQ corrispondenti e dei soli campi necessari (minimizzazione, anche in ottica GDPR).
- Igiene per il caso statico: `robots.txt` già esclude `/data/` dall'indicizzazione; in `index.html` c'è un meta `noindex` commentato.

## Struttura

- `index.html` — pagina e segnaposto dei testi
- `js/config.js` — **unico file di configurazione**
- `js/main.js` — logica del filtro (non modificarlo)
- `css/style.css` — stile minimal, variabili CSS in `:root`
- `data/faq-demo.json` — 39 FAQ demo (`[FAQ_DOMANDA_xx]` / `[FAQ_RISPOSTA_xx]`)
- `img/logo-placeholder.svg` — logo segnaposto
- `robots.txt` — esclude `/data/` dai motori di ricerca
