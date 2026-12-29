# Tool search

Snippet gratuito e standalone: una casella di ricerca che filtra un elenco (JSON) e mostra i risultati in tempo reale. Nessuna dipendenza, nessun build: HTML + un CSS minimal + JavaScript vanilla.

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

1. **Testi e metadati** — sostituire i segnaposto `[...]` in `index.html` (titolo, istruzioni, logo, copertina, link footer, analytics).
2. **Campi e comportamento** — modificare solo `js/config.js`:
   - `dataUrl`: percorso del tuo JSON (array di oggetti);
   - `searchFields`: campi su cui cercare (prefisso, case/accent-insensitive);
   - `primaryField`: campo titolo del risultato, con match evidenziato;
   - `accentField`: campo mostrato nel titolo in colore accento (opzionale);
   - `resultFields`: campi mostrati sotto il titolo;
   - `maxResults`, `debounceMs`.
3. **Dati** — sostituire `data/dati-demo.json` con i propri record, usando gli stessi nomi dei campi di `config.js`. I file `dati-demo-*.json` sono solo esempi.
4. **Aspetto** — colori, font e dimensioni si cambiano dalle variabili CSS in cima a `css/style.css` (`:root`).

## Dati privati: usare l'API

In modalità statica il JSON è scaricabile da chiunque: va bene solo per **dati pubblici**. Per dati privati o personali non shipparli nel browser: imposta `apiUrl` in `js/config.js` (es. `/api/ricerca?q=`) verso un endpoint server-side che restituisce solo i risultati della query, mai il dataset completo, eventualmente con `apiHeaders` (es. `Authorization`) per un token per-deployment. Vedi la sezione "Sicurezza dei dati" più sotto.

## Sicurezza dei dati

- Statico = pubblico per definizione (offuscare il file non basta).
- Dati privati/personali → solo via API server-side, con restituzione dei soli match e dei soli campi necessari (minimizzazione, anche in ottica GDPR).
- Igiene per il caso statico: `robots.txt` già esclude `/data/` dall'indicizzazione; in `index.html` c'è un meta `noindex` commentato.

## Struttura

- `index.html` — pagina e segnaposto dei testi
- `js/config.js` — **unico file di configurazione**
- `js/main.js` — logica della ricerca (non modificarlo)
- `css/style.css` — stile minimal, variabili CSS in `:root`
- `data/` — dataset demo (`dati-demo.json` è quello usato di default)
- `img/` — logo e copertina segnaposto (SVG)
- `robots.txt` — esclude `/data/` dai motori di ricerca
