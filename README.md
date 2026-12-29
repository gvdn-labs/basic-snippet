# basic-snippet

Raccolta di **snippet gratuiti per il web**, pronti da copiare e personalizzare. Ogni cartella è uno snippet autonomo, vanilla (HTML + CSS + JavaScript, nessuna dipendenza, nessun build), pensato per essere incorporato in qualsiasi sito statico o come demo su GitHub Pages.

[English version](README.en.md)

## Snippet inclusi

| Cartella | Cosa fa | Demo |
|---|---|---|
| [`tool-search/`](tool-search/) | Ricerca in tempo reale su un elenco JSON (es. comuni, codici, CAP) con evidenziazione dei risultati | [README](tool-search/README.md) |
| [`faq-search/`](faq-search/) | Filtro in tempo reale di FAQ in accordion, da dataset JSON | [README](faq-search/README.md) |

## Come si usa uno snippet

1. Scegliere la cartella dello snippet.
2. Servirla con un server statico (in locale: `python3 -m http.server 8000`), oppure caricarla su un hosting statico: il caricamento via `fetch` non funziona aprendo il file con `file://`.
3. Personalizzare: segnaposto `[...]` nell'`index.html` di ciascuno snippet, opzioni in `js/config.js`, dati in `data/`, stile tramite le variabili CSS in `css/style.css`.

Ogni snippet ha il proprio README (ITA e ENG) con le istruzioni dettagliate.

## Sicurezza dei dati

Gli snippet in modalità statica sono pensati per **dati pubblici**: qualsiasi file servito dal sito è scaricabile da chi ne conosce l'URL. Per dati privati o personali usare la modalità API (`apiUrl` in `js/config.js`) con un endpoint server-side che restituisce solo i risultati. Vedi la sezione "Sicurezza dei dati" nel README di ciascuno snippet.

## Struttura

- `tool-search/` — snippet di ricerca su elenco
- `faq-search/` — snippet FAQ con filtro
- Ogni snippet è autocontenuto: per usarne uno basta copiare la sua cartella.

---

## 🔒 Versione supportata?

Questi snippet sono **free e open source**: copi, incolli, modifichi.
Se ti serve una versione **supportata**, un componente su misura o un **audit** del tuo sito che li usa, lavoriamo insieme:

👉 **[Prenota l'audit su ctrlspc.com](https://ctrlspc.com/checkout/consulenza/)**

Sito: [ctrlspc.com](https://ctrlspc.com) — automazioni e AI per aziende.
