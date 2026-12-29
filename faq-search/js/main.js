/* FAQ search - snippet vanilla.
   Nessuna dipendenza esterna. NON modificare questo file: la configurazione vive in js/config.js
   (window.TOOL_SEARCH_CONFIG), caricato da index.html prima di questo script. */
const CONFIG = Object.assign({
  dataUrl: 'data/faq-demo.json',
  apiUrl: null,
  apiHeaders: {},
  searchFields: ['question', 'answer'],
  maxResults: 0,
  debounceMs: 150,
}, window.TOOL_SEARCH_CONFIG || {});

const searchInput = document.getElementById('search');
const faqList = document.getElementById('faq-list');

let datasetPromise = null;
let dataset = [];

const loadDataset = () => {
  if (!datasetPromise) {
    datasetPromise = fetch(CONFIG.dataUrl)
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(data => {
        dataset = data;
        return data;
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

// Evidenzia tutte le occorrenze della query (case/accent-insensitive).
// Mappa ogni carattere normalizzato alla sua posizione originale, così
// l'evidenziazione resta corretta anche con caratteri accentati.
const highlight = (text, query) => {
  const q = normalize(query);
  if (!q) return escapeHtml(text);
  const map = [];
  let normalized = '';
  for (let i = 0; i < text.length; i++) {
    const n = normalize(text[i]);
    for (let j = 0; j < n.length; j++) map.push(i);
    normalized += n;
  }
  let out = '';
  let pos = 0;
  let i = 0;
  while (i <= normalized.length - q.length) {
    const idx = normalized.indexOf(q, i);
    if (idx === -1) break;
    const start = map[idx];
    const end = map[idx + q.length - 1] + 1;
    out += escapeHtml(text.slice(pos, start)) +
      `<mark>${escapeHtml(text.slice(start, end))}</mark>`;
    pos = end;
    i = idx + q.length;
  }
  return out + escapeHtml(text.slice(pos));
};

const matchesQuery = (item, query) => {
  const q = normalize(query);
  if (!q) return true;
  return CONFIG.searchFields.some(
    field => item[field] && normalize(item[field]).includes(q)
  );
};

const render = items => {
  const query = searchInput.value;
  if (items.length === 0) {
    faqList.innerHTML = '<p class="notice">Nessun risultato trovato.</p>';
    return;
  }
  const shown = CONFIG.maxResults > 0 ? items.slice(0, CONFIG.maxResults) : items;
  faqList.innerHTML = shown
    .map(item => `
      <details class="faq">
        <summary>${highlight(item.question ?? '', query)}</summary>
        <div class="answer">${highlight(item.answer ?? '', query)}</div>
      </details>
    `)
    .join('') +
    (CONFIG.maxResults > 0 && items.length > CONFIG.maxResults
      ? `<p class="notice">Prime ${CONFIG.maxResults} FAQ mostrate su ${items.length}.</p>`
      : '');
};

const renderNotice = (message, isError = false) => {
  faqList.innerHTML = `<p class="notice${isError ? ' error' : ''}">${escapeHtml(message)}</p>`;
};

const filter = async query => {
  if (!query.trim()) {
    render(dataset);
    return;
  }
  try {
    if (CONFIG.apiUrl) {
      const res = await fetch(CONFIG.apiUrl + encodeURIComponent(query), {
        headers: CONFIG.apiHeaders,
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      render(await res.json());
    } else {
      render(dataset.filter(item => matchesQuery(item, query)));
    }
  } catch (err) {
    renderNotice('Errore nel caricamento dei dati. Riprova.', true);
  }
};

(async () => {
  renderNotice('Caricamento…');
  try {
    await loadDataset();
    render(dataset);
  } catch (err) {
    renderNotice('Errore nel caricamento dei dati. Riprova.', true);
    return;
  }
  let debounceTimer = null;
  searchInput.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => filter(searchInput.value), CONFIG.debounceMs);
  });
})();
