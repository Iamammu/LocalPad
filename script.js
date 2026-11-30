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
