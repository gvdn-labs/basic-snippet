/* Tool search - snippet vanilla, nessuna dipendenza.
   NON modificare questo file: la configurazione vive in js/config.js
   (window.TOOL_SEARCH_CONFIG), caricato da index.html prima di questo script. */
const CONFIG = Object.assign({
  dataUrl: 'data/dati-demo.json',
  apiUrl: null,
  apiHeaders: {},
  searchFields: ['nome'],
  primaryField: 'nome',
  accentField: null,
  resultFields: [],
  maxResults: 50,
  debounceMs: 150,
}, window.TOOL_SEARCH_CONFIG || {});

const searchInput = document.getElementById('search');
const matchList = document.getElementById('match-list');

let datasetPromise = null;

const loadDataset = () => {
  if (!datasetPromise) {
    datasetPromise = fetch(CONFIG.dataUrl)
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .catch(err => {
        datasetPromise = null;
        throw err;
      });
  }
  return datasetPromise;
};

const normalize = value =>
  String(value)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();

const escapeHtml = value =>
  String(value).replace(/[&<>"']/g, ch => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[ch]));

const highlight = (text, query) => {
  const q = normalize(query);
  if (!q) return escapeHtml(text);
  // Mappa ogni carattere normalizzato alla sua posizione nella stringa originale,
  // così l'evidenziazione resta corretta anche con caratteri accentati.
  const map = [];
  let normalized = '';
  for (let i = 0; i < text.length; i++) {
    const n = normalize(text[i]);
    for (let j = 0; j < n.length; j++) map.push(i);
    normalized += n;
  }
  const idx = normalized.indexOf(q);
  if (idx === -1) return escapeHtml(text);
  const start = map[idx];
  const end = map[Math.min(idx + q.length - 1, map.length - 1)] + 1;
  return `${escapeHtml(text.slice(0, start))}<mark>${escapeHtml(text.slice(start, end))}</mark>${escapeHtml(text.slice(end))}`;
};

const findMatches = (data, query) => {
  const q = normalize(query);
  if (!q) return [];
  const matches = [];
  for (const item of data) {
    const hit = CONFIG.searchFields.some(
      field => item[field] && normalize(item[field]).startsWith(q)
    );
    if (hit) matches.push(item);
    if (matches.length >= CONFIG.maxResults) break;
  }
  return matches;
};

const renderResults = matches => {
  if (matches.length === 0) {
    matchList.innerHTML = '<p class="notice">Nessun risultato trovato.</p>';
    return;
  }
  const query = searchInput.value;
  const html = matches
    .map(item => {
      const title = highlight(item[CONFIG.primaryField] ?? '', query);
      const accent = CONFIG.accentField && item[CONFIG.accentField]
        ? ` <span class="accent">${escapeHtml(item[CONFIG.accentField])}</span>`
        : '';
      const meta = CONFIG.resultFields
        .filter(field => field !== CONFIG.primaryField && field !== CONFIG.accentField && item[field])
        .map(field => `<span class="meta">${escapeHtml(item[field])}</span>`)
        .join('');
      return `
      <div class="result">
        <h2>${title}${accent}</h2>
        ${meta}
      </div>
    `;
    })
    .join('');
  const truncated = matches.length >= CONFIG.maxResults
    ? `<p class="notice">Primi ${CONFIG.maxResults} risultati mostrati.</p>`
    : '';
  matchList.innerHTML = html + truncated;
};

const renderNotice = (message, isError = false) => {
  matchList.innerHTML = `<p class="notice${isError ? ' error' : ''}">${escapeHtml(message)}</p>`;
};

const search = async query => {
  if (!query.trim()) {
    matchList.innerHTML = '';
    return;
  }
  renderNotice('Ricerca in corso…');
  try {
    let matches;
    if (CONFIG.apiUrl) {
      const res = await fetch(CONFIG.apiUrl + encodeURIComponent(query), {
        headers: CONFIG.apiHeaders,
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      matches = await res.json();
    } else {
      const data = await loadDataset();
      matches = findMatches(data, query);
    }
    renderResults(matches);
  } catch (err) {
    renderNotice('Errore nel caricamento dei dati. Riprova.', true);
  }
};

let debounceTimer = null;
searchInput.addEventListener('input', () => {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => search(searchInput.value), CONFIG.debounceMs);
});
