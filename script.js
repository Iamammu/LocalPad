// LocalPad - Build 01: base page
const pad = document.getElementById('pad');
document.getElementById('year').textContent = new Date().getFullYear();

// Build 02: Autosave to localStorage
const KEY = 'localpad.notes';
let notes = JSON.parse(localStorage.getItem(KEY) || 'null') || [{ id: 1, title: 'Untitled', body: '' }];
let current = notes[0];
pad.value = current.body;
function save() { localStorage.setItem(KEY, JSON.stringify(notes)); }
pad.addEventListener('input', () => {
  current.body = pad.value;
  save();
});

// Build 03: Save status indicator
const saveState = document.getElementById('saveState');
let saveTimer;
pad.addEventListener('input', () => {
  saveState.textContent = 'Saving...';
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => { saveState.textContent = 'Saved locally'; }, 400);
});

// Build 04: Word and character count
const count = document.getElementById('count');
function updateCount() {
  const t = pad.value.trim();
  const words = t ? t.split(/\s+/).length : 0;
  count.textContent = `${words} words, ${pad.value.length} chars`;
}
pad.addEventListener('input', updateCount);
pad.addEventListener('noteload', updateCount);
updateCount();

// Build 05: Sidebar with new notes
const list = document.getElementById('list');
function renderList() {
  list.innerHTML = '';
  const q = document.getElementById('search').value.toLowerCase();
  notes.filter(n => (n.title + n.body).toLowerCase().includes(q)).forEach(n => {
    const li = document.createElement('li');
    li.textContent = n.title || 'Untitled';
    if (n === current) li.className = 'active';
    li.onclick = () => openNote(n);
    list.appendChild(li);
  });
}
function openNote(n) { current = n; pad.value = n.body; pad.dispatchEvent(new Event('noteload')); renderList(); }
document.getElementById('newNote').onclick = () => {
  const n = { id: Date.now(), title: 'Untitled', body: '' };
  notes.unshift(n); save(); openNote(n);
};
renderList();

// Build 06: Click a note to switch
// Build 07: Delete note
document.getElementById('delNote').onclick = () => {
  if (!confirm('Delete this note?')) return;
  notes = notes.filter(n => n !== current);
  if (!notes.length) notes.push({ id: Date.now(), title: 'Untitled', body: '' });
  save(); openNote(notes[0]);
};

// Build 08: Editable note title
const title = document.getElementById('title');
title.value = current.title;
title.addEventListener('input', () => { current.title = title.value; save(); renderList(); });
pad.addEventListener('noteload', () => { title.value = current.title; });

// Build 09: Dark and light theme toggle
const themeBtn = document.getElementById('theme');
themeBtn.onclick = () => {
  const dark = document.body.dataset.theme !== 'dark';
  document.body.dataset.theme = dark ? 'dark' : '';
  themeBtn.textContent = dark ? 'Light' : 'Dark';
  localStorage.setItem('localpad.theme', dark ? 'dark' : 'light');
};

// Build 10: Remember theme choice
if (localStorage.getItem('localpad.theme') === 'dark') themeBtn.click();

// Build 11: Search notes
document.getElementById('search').addEventListener('input', renderList);

// Build 12: Language selector per note
const lang = document.getElementById('lang');
lang.value = current.lang || 'text';
lang.onchange = () => { current.lang = lang.value; save(); };
pad.addEventListener('noteload', () => { lang.value = current.lang || 'text'; });

// Build 13: Tab key inserts spaces
pad.addEventListener('keydown', e => {
  if (e.key !== 'Tab') return;
  e.preventDefault();
  pad.setRangeText('  ', pad.selectionStart, pad.selectionEnd, 'end');
  pad.dispatchEvent(new Event('input'));
});

// Build 14: Copy to clipboard
const copyBtn = document.getElementById('copy');
copyBtn.onclick = async () => {
  await navigator.clipboard.writeText(pad.value);
  copyBtn.textContent = 'Copied!';
  setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1200);
};

// Build 15: Download note as file
const EXT = { text: 'txt', js: 'js', py: 'py', sql: 'sql', json: 'json', sh: 'sh', html: 'html' };
function downloadFile(name, text, type) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
document.getElementById('download').onclick = () =>
  downloadFile((current.title || 'note') + '.' + (EXT[current.lang] || 'txt'), pad.value, 'text/plain');
