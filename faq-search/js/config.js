/* Configurazione del tool FAQ search.
   Personalizza SOLO questo file: main.js legge window.TOOL_SEARCH_CONFIG
   e non va modificato. */
window.TOOL_SEARCH_CONFIG = {
  // Sorgente dati locale (JSON array di oggetti { question, answer }).
  dataUrl: 'data/faq-demo.json',
  // Sorgente remota (API): se impostata, viene usata al posto di dataUrl.
  // La query viene passata come parametro "q". Esempio: apiUrl: '/api/faq?q='
  // La risposta deve essere un array JSON con gli stessi campi.
  // Vedi la sezione "Sicurezza dei dati" del README: con contenuti privati
  // usare SEMPRE l'API lato server, mai il JSON statico.
  apiUrl: null,
  // Header extra da inviare solo alle chiamate API (es. token per-deployment:
  // { 'Authorization': 'Bearer <token>' }). Mai credenziali vere lato client.
  apiHeaders: {},
  // Campi su cui cercare (match "contiene", case/accent-insensitive).
  searchFields: ['question', 'answer'],
  // Numero massimo di FAQ mostrate (0 = illimitate).
  maxResults: 0,
  // Millisecondi di attesa dopo l'ultimo tasto prima di filtrare.
  debounceMs: 150,
};
