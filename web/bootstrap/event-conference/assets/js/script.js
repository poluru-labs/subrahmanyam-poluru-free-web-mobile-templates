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

const speakers = [
  [
    'Anika Poluru',
    'Design Director, Layers',
    'Anika talks about design systems and product work at Layers.',
  ],
  [
    'Dev Subra',
    'Founder, Orbit',
    'Dev talks about tools for independent creators and small teams.',
  ],
  [
    'Mira Subbu',
    'Creative Lead, Forma',
    'Mira talks about emerging technology and digital product work.',
  ],
];

$$('[data-speaker]').forEach((button) => {
  button.addEventListener('click', () => {
    const [name, role, bio] = speakers[button.dataset.speaker];
    $('#speaker-detail h2').textContent = name;

    const roleEl = document.createElement('span');
    roleEl.className = 'eyebrow';
    roleEl.textContent = role;

    const bioEl = document.createElement('p');
    bioEl.textContent = bio;

    const note = document.createElement('p');
    note.className = 'fine';
    note.textContent = 'Fictional speaker profile for this concept event.';

    $('#speaker-content').replaceChildren(roleEl, bioEl, note);
    $('#speaker-detail').showModal();
  });
});

const sessions = [
  { id: 1, day: 1, time: '09:00 AM', type: 'Opening keynote', title: 'A future worth making', speaker: 'Anika Poluru', place: 'Main stage' },
  { id: 2, day: 1, time: '10:30 AM', type: 'Conversation', title: 'Small teams. Unreasonably big ideas.', speaker: 'Dev Subra', place: 'Main stage' },
  { id: 3, day: 1, time: '01:00 PM', type: 'Workshop', title: 'Designing for the beautifully human', speaker: 'Mira Subbu', place: 'Studio A' },
  { id: 4, day: 1, time: '03:00 PM', type: 'Community', title: 'The conversations between the talks', speaker: 'Hosted by Tara Poluru', place: 'The courtyard' },
  { id: 5, day: 2, time: '09:30 AM', type: 'Keynote', title: 'The internet we want to live in', speaker: 'Mira Subbu', place: 'Main stage' },
  { id: 6, day: 2, time: '11:00 AM', type: 'Workshop', title: 'From blank page to bold idea', speaker: 'Anika Poluru', place: 'Studio A' },
  { id: 7, day: 2, time: '02:00 PM', type: 'Panel', title: 'What comes after the next big thing?', speaker: 'Dev Subra & Mira Subbu', place: 'Main stage' },
  { id: 8, day: 2, time: '04:00 PM', type: 'Closing social', title: 'This is only the beginning', speaker: 'Hosted by Tara Poluru', place: 'The courtyard' },
];

let savedSessions = read('unfold-schedule', []);
let day = '1';

function sessionRow(session) {
  const article = document.createElement('article');
  article.className = 'schedule-row';

  const time = document.createElement('time');
  if (day === 'saved') {
    time.append('Sep ' + (22 + session.day), document.createElement('br'));
  }
  time.append(session.time);

  const copy = document.createElement('div');
  const type = document.createElement('span');
  type.className = 'tag';
  type.textContent = session.type;
  const title = document.createElement('h3');
  title.textContent = session.title;
  const speaker = document.createElement('p');
  speaker.textContent = session.speaker;
  copy.append(type, title, speaker);

  const place = document.createElement('span');
  place.className = 'fine muted';
  place.textContent = session.place;

  const saved = savedSessions.includes(session.id);
  const button = document.createElement('button');
  button.className = 'icon-btn';
  button.dataset.session = String(session.id);
  button.setAttribute('aria-label', (saved ? 'Remove ' : 'Save ') + session.title);
  button.setAttribute('aria-pressed', String(saved));
  button.textContent = saved ? '✓' : '+';

  article.append(time, copy, place, button);
  return article;
}

function renderSchedule() {
  const rows = sessions.filter((session) =>
    day === 'saved' ? savedSessions.includes(session.id) : String(session.day) === day
  );
  $('#saved-count').textContent = String(savedSessions.length);
  if (!rows.length) {
    const empty = document.createElement('p');
    empty.className = 'empty';
    empty.textContent = 'No saved sessions yet. Use the + button on a session.';
    $('#schedule-rows').replaceChildren(empty);
    return;
  }
  $('#schedule-rows').replaceChildren(...rows.map(sessionRow));
}

$$('[data-day]').forEach((button) => {
  button.addEventListener('click', () => {
    day = button.dataset.day;
    $$('[data-day]').forEach((other) => {
      other.classList.toggle('active', other === button);
      other.setAttribute('aria-pressed', other === button);
    });
    renderSchedule();
  });
});

$('#schedule-rows').addEventListener('click', (e) => {
  const button = e.target.closest('[data-session]');
  if (!button) return;
  const id = Number(button.dataset.session);
  savedSessions = savedSessions.includes(id)
    ? savedSessions.filter((sessionId) => sessionId !== id)
    : [...savedSessions, id];
  save('unfold-schedule', savedSessions);
  renderSchedule();
});
renderSchedule();

let selectedPass = 'All-access pass';
const rates = { 'Day pass': 149, 'All-access pass': 249, 'Team pass': 199 };

function total() {
  const quantity = Number($('#pass-form [name=quantity]').value);
  $('#reservation-total').textContent =
    selectedPass +
    ' · ' +
    quantity +
    ' × $' +
    rates[selectedPass] +
    ' = $' +
    (quantity * rates[selectedPass]).toLocaleString() +
    ' (demo total)';
}

$$('[data-pass]').forEach((button) => {
  button.addEventListener('click', () => {
    selectedPass = button.dataset.pass;
    $('#pass-dialog h2').textContent = selectedPass;
    const quantity = $('#pass-form [name=quantity]');
    quantity.min = selectedPass === 'Team pass' ? 3 : 1;
    quantity.value = quantity.min;
    total();
    $('#pass-dialog').showModal();
  });
});
$('#pass-form [name=quantity]').addEventListener('input', total);

$('#pass-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const data = { ...Object.fromEntries(new FormData(e.target)), pass: selectedPass };
  save('unfold-reservation', data);
  $('#pass-dialog').close();
  e.target.reset();
  toast('Pass note saved in this browser. No charge or real registration.');
});
