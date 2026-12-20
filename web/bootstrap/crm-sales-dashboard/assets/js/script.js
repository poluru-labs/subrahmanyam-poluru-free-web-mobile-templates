const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

const read = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};

const save = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    toast('Saved for this session. Browser storage is unavailable.');
    return false;
  }
};

let toastTimer;
function toast(message) {
  $('#toast').textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    $('#toast').textContent = '';
  }, 4500);
}

$$('[data-open]').forEach((el) => {
  el.addEventListener('click', () => $('#' + el.dataset.open).showModal());
});
$$('[data-close]').forEach((el) => {
  el.addEventListener('click', () => el.closest('dialog').close());
});
$$('dialog').forEach((el) => {
  el.addEventListener('click', (e) => {
    if (e.target !== el) return;
    const r = el.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) {
      el.close();
    }
  });
});
$$('.menu-toggle').forEach((el) => {
  el.addEventListener('click', () => {
    const target = document.getElementById(el.getAttribute('aria-controls'));
    const open = target.classList.toggle('open');
    el.setAttribute('aria-expanded', String(open));
  });
});
$$('.nav-links a, .side-links a').forEach((a) => {
  a.addEventListener('click', () => {
    const parent = a.closest('.nav-links, .sidebar');
    if (!parent) return;
    parent.classList.remove('open');
    const toggle = $('[aria-controls="' + parent.id + '"]');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
  });
});

function downloadFile(name, contents, type = 'text/plain') {
  const url = URL.createObjectURL(new Blob([contents], { type }));
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function csvCell(v) {
  let s = String(v);
  if (/^[=+@\-\t\r]/.test(s)) s = "'" + s;
  return '"' + s.replaceAll('"', '""') + '"';
}

const stages = ['Qualified', 'Proposal', 'Negotiation', 'Won'];
const stageClass = { Won: 'green', Negotiation: 'orange', Qualified: 'gray' };
let deals = read('pipeline-deals', [
  { id: 1, name: 'Layers · Enterprise plan', contact: 'Arjun Poluru', value: 28000, stage: 'Negotiation' },
  { id: 2, name: 'Quotient · Team expansion', contact: 'Anika Subra', value: 18500, stage: 'Proposal' },
  { id: 3, name: 'Sisyphus · Annual partnership', contact: 'Kiran Subbu', value: 32000, stage: 'Qualified' },
  { id: 4, name: 'Circooles · Platform migration', contact: 'Neha Poluru', value: 24800, stage: 'Negotiation' },
  { id: 5, name: 'Nietzsche · Growth plan', contact: 'Ishaan Subra', value: 21500, stage: 'Proposal' },
  { id: 6, name: 'Mellow · Starter package', contact: 'Tara Subbu', value: 8250, stage: 'Won' },
]);

const money = (n) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);

function dealRow(deal) {
  const tr = document.createElement('tr');

  const nameCell = document.createElement('td');
  const name = document.createElement('strong');
  name.textContent = deal.name;
  nameCell.append(name);

  const contactCell = document.createElement('td');
  contactCell.textContent = deal.contact;

  const valueCell = document.createElement('td');
  valueCell.textContent = money(deal.value);

  const stageCell = document.createElement('td');
  const tag = document.createElement('span');
  tag.className = 'tag ' + (stageClass[deal.stage] || '');
  tag.textContent = deal.stage;
  stageCell.append(tag);

  const actionCell = document.createElement('td');
  if (deal.stage === 'Won') {
    const closed = document.createElement('span');
    closed.className = 'fine muted';
    closed.textContent = 'Closed';
    actionCell.append(closed);
  } else {
    const button = document.createElement('button');
    button.className = 'btn small';
    button.dataset.advance = String(deal.id);
    button.textContent = 'Advance';
    actionCell.append(button);
  }

  tr.append(nameCell, contactCell, valueCell, stageCell, actionCell);
  return tr;
}

function stageItem(stage, index) {
  const items = deals.filter((d) => d.stage === stage);
  const wrap = document.createElement('div');
  wrap.className = 'stage-item';

  const row = document.createElement('div');
  row.className = 'row';
  const label = document.createElement('span');
  label.textContent = stage + ' ';
  const count = document.createElement('span');
  count.className = 'muted';
  count.textContent = '(' + items.length + ')';
  label.append(count);
  const total = document.createElement('strong');
  total.textContent = money(items.reduce((sum, d) => sum + d.value, 0));
  row.append(label, total);

  const progress = document.createElement('div');
  progress.className = 'progress';
  const bar = document.createElement('span');
  const width = deals.length ? (items.length / deals.length) * 100 : 0;
  bar.style.width = width + '%';
  bar.style.opacity = String(1 - index * 0.15);
  progress.append(bar);

  wrap.append(row, progress);
  return wrap;
}

function renderDeals() {
  const query = $('#deal-search').value.toLowerCase();
  const filter = $('#stage-filter').value;
  const filtered = deals.filter(
    (d) => (d.name + ' ' + d.contact).toLowerCase().includes(query) && (filter === 'all' || d.stage === filter)
  );

  $('#deal-rows').replaceChildren(...filtered.map(dealRow));
  $('#deal-empty').hidden = filtered.length > 0;
  $('#pipeline-value').textContent = money(deals.filter((d) => d.stage !== 'Won').reduce((sum, d) => sum + d.value, 0));
  $('#deal-count').textContent = String(deals.filter((d) => d.stage !== 'Won').length);
  $('#won-count').textContent = String(deals.filter((d) => d.stage === 'Won').length);
  $('#stage-breakdown').replaceChildren(...stages.map(stageItem));
}

$('#deal-search').addEventListener('input', renderDeals);
$('#stage-filter').addEventListener('change', renderDeals);

$('#deal-rows').addEventListener('click', (e) => {
  const button = e.target.closest('[data-advance]');
  if (!button) return;
  const deal = deals.find((d) => String(d.id) === button.dataset.advance);
  deal.stage = stages[Math.min(stages.indexOf(deal.stage) + 1, 3)];
  save('pipeline-deals', deals);
  renderDeals();
  toast(deal.name + ' moved to ' + deal.stage + ' in this browser.');
});

$('#deal-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const values = Object.fromEntries(new FormData(e.target));
  deals.unshift({ ...values, value: Number(values.value), id: Date.now() });
  save('pipeline-deals', deals);
  $('#deal-search').value = '';
  $('#stage-filter').value = 'all';
  renderDeals();
  $('#new-deal').close();
  e.target.reset();
  toast('Deal kept in this browser. Nothing was sent.');
});

$('#export').addEventListener('click', () => {
  downloadFile(
    'pipeline-deals.csv',
    [['Deal', 'Contact', 'Value USD', 'Stage'], ...deals.map((d) => [d.name, d.contact, d.value, d.stage])]
      .map((row) => row.map(csvCell).join(','))
      .join('\n'),
    'text/csv'
  );
  toast('CSV saved from this browser. Nothing was sent.');
});

renderDeals();
