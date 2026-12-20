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

const coinNames = { BTC: 'Bitcoin', ETH: 'Ethereum', SOL: 'Solana', LINK: 'Chainlink' };
let watched = read('coinspace-watchlist', ['BTC', 'ETH']);

function watchRow(code) {
  const row = document.createElement('div');
  row.className = 'row divider';
  const name = document.createElement('strong');
  name.textContent = coinNames[code];
  const tag = document.createElement('span');
  tag.className = 'tag';
  tag.textContent = code;
  row.append(name, tag);
  return row;
}

function renderWatchlist() {
  $$('.watch-toggle').forEach((button) => {
    const selected = watched.includes(button.dataset.coin);
    button.setAttribute('aria-pressed', selected);
    button.setAttribute(
      'aria-label',
      (selected ? 'Remove ' : 'Add ') + coinNames[button.dataset.coin] + (selected ? ' from' : ' to') + ' watchlist'
    );
  });

  const list = $('#watchlist-items');
  if (!watched.length) {
    const empty = document.createElement('p');
    empty.className = 'fine muted';
    empty.textContent = 'Star an asset above to keep it on this list.';
    list.replaceChildren(empty);
    return;
  }
  list.replaceChildren(...watched.map(watchRow));
}

$$('.watch-toggle').forEach((button) => {
  button.addEventListener('click', () => {
    const code = button.dataset.coin;
    watched = watched.includes(code) ? watched.filter((item) => item !== code) : [...watched, code];
    save('coinspace-watchlist', watched);
    renderWatchlist();
  });
});
renderWatchlist();

$('#asset-search').addEventListener('input', (e) => {
  let count = 0;
  $$('#asset-rows tr').forEach((row) => {
    row.hidden = !row.textContent.toLowerCase().includes(e.target.value.toLowerCase());
    if (!row.hidden) count += 1;
  });
  $('#asset-empty').hidden = count > 0;
});

const paths = {
  week: [140, 155, 110, 126, 82, 64, 73, 35, 53, 29, 60, 39, 40],
  month: [170, 160, 168, 125, 139, 100, 113, 70, 90, 45, 65, 30, 40],
  year: [179, 173, 180, 158, 165, 122, 147, 101, 117, 69, 97, 55, 40],
};

$$('[data-period]').forEach((button) => {
  button.addEventListener('click', () => {
    $$('[data-period]').forEach((other) => {
      other.classList.toggle('active', other === button);
      other.setAttribute('aria-pressed', other === button);
    });
    const d = paths[button.dataset.period].map((y, i) => (i ? 'L' : 'M') + (45 + i * 45) + ' ' + y).join(' ');
    $('#cryptoline').setAttribute('d', d);
    $('#cryptoarea').setAttribute('d', d + 'V195H45Z');
    const labels = {
      week: ['Sep 08', 'Sep 09', 'Sep 10', 'Sep 11', 'Sep 12', 'Sep 14'],
      month: ['Sep 01', 'Sep 06', 'Sep 11', 'Sep 16', 'Sep 21', 'Sep 26'],
      year: ['Oct 25', 'Dec 25', 'Feb 26', 'Apr 26', 'Jun 26', 'Sep 26'],
    };
    $$('.balance-card .chart text')
      .slice(-6)
      .forEach((text, i) => {
        text.textContent = labels[button.dataset.period][i];
      });
    $('#chart-caption').textContent =
      {
        week: 'September 8–14, 2026',
        month: 'September 2026',
        year: 'October 2025 – September 2026',
      }[button.dataset.period] + ' · Illustrative performance';
  });
});

let transactions = read('coinspace-transactions', [
  { asset: 'Bitcoin (BTC)', type: 'Buy', amount: 0.025, price: 64285.4, date: 'Sep 14, 2026' },
  { asset: 'Ethereum (ETH)', type: 'Buy', amount: 0.5, price: 2684.82, date: 'Sep 12, 2026' },
]);

function transactionRow(entry) {
  const row = document.createElement('div');
  row.className = 'row transaction';

  const person = document.createElement('div');
  person.className = 'person';
  const icon = document.createElement('span');
  icon.className = 'transaction-icon';
  icon.textContent = entry.type === 'Buy' ? '↙' : '↗';
  const copy = document.createElement('div');
  const title = document.createElement('strong');
  title.textContent = entry.type + ' ' + entry.asset;
  const date = document.createElement('p');
  date.textContent = entry.date;
  copy.append(title, date);
  person.append(icon, copy);

  const amount = document.createElement('div');
  amount.className = 'amount';
  const qty = document.createElement('strong');
  qty.textContent = Number(entry.amount).toLocaleString(undefined, { maximumFractionDigits: 8 });
  const value = document.createElement('p');
  value.textContent =
    '$' +
    (entry.amount * entry.price).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  amount.append(qty, value);

  row.append(person, amount);
  return row;
}

function renderTransactions() {
  $('#transaction-list').replaceChildren(...transactions.slice(0, 6).map(transactionRow));
}

$('#transaction-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  transactions.unshift({
    ...data,
    amount: Number(data.amount),
    price: Number(data.price),
    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  });
  save('coinspace-transactions', transactions);
  renderTransactions();
  $('#transaction-dialog').close();
  e.target.reset();
  toast('Journal entry saved in this browser. No trade was placed.');
});
renderTransactions();

$('#crypto-export').addEventListener('click', () => {
  downloadFile(
    'coinspace-journal.csv',
    [
      ['Asset', 'Type', 'Amount', 'Price USD', 'Date'],
      ...transactions.map((t) => [t.asset, t.type, t.amount, t.price, t.date]),
    ]
      .map((row) => row.map(csvCell).join(','))
      .join('\n'),
    'text/csv'
  );
  toast('Journal CSV saved from this browser. Nothing was sent.');
});
