/* Configurazione del tool search.
   Personalizza SOLO questo file: main.js legge window.TOOL_SEARCH_CONFIG
   e non va modificato. */
window.TOOL_SEARCH_CONFIG = {
  // Sorgente dati locale (JSON array con gli stessi campi di resultFields).
  dataUrl: 'data/dati-demo.json',
  // Sorgente remota (API): se impostata, viene usata al posto di dataUrl.
  // La query viene passata come parametro "q". Esempio: apiUrl: '/api/ricerca?q='
  // La risposta deve essere un array JSON con gli stessi campi.
  // Vedi la sezione "Sicurezza dei dati" del README: con dati privati usare SEMPRE
  // l'API lato server, mai il JSON statico.
  apiUrl: null,
  // Header extra da inviare solo alle chiamate API (non al JSON statico).
  // Esempio con token per-deployment: apiHeaders: { 'Authorization': 'Bearer <token>' }.
  // Attenzione: una chiave lato client e' comunque visibile a chi ispeziona la
  // pagina: protegge dallo scraping, non dall'utente singolo. Mai credenziali vere.
  apiHeaders: {},
  // Campi su cui cercare (match per prefisso, case/accent-insensitive).
  searchFields: ['nome', 'codice', 'categoria', 'dettaglio'],
  // Campo principale del risultato: è il titolo ed è quello in cui evidenziamo il match.
  primaryField: 'nome',
  // Campo mostrato con il colore accento nel titolo del risultato.
  accentField: 'dettaglio',
  // Campi mostrati sotto il titolo, nell'ordine indicato. Stringa vuota = omesso.
  resultFields: ['codice', 'dettaglio', 'categoria', 'note'],
  // Numero massimo di risultati mostrati.
  maxResults: 50,
  // Millisecondi di attesa dopo l'ultimo tasto prima di cercare.
  debounceMs: 150,
};
