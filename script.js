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
