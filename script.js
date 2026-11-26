
const btnGroup = document.getElementById('btn-group');
const resetBtn = document.getElementById('reset-btn');
const lastKeyEl = document.getElementById('last-key');
const msgEl = document.getElementById('msg');
const pointsEl = document.getElementById('points');
const logBody = document.getElementById('log-body');

let points = 0;
let count = 0;

function triggerKey(rawKey) {
  const isSpace = rawKey === ' ';
  const label = isSpace ? 'Space' : rawKey;
  lastKeyEl.textContent = label;

  let actionNote = 'Key pressed';

  if (rawKey === 'Enter') {
    actionNote = 'Submitted action';
    msgEl.textContent = 'Enter pressed — action submitted.';
  } else if (rawKey === 'ArrowUp') {
    points += 5;
    pointsEl.textContent = points;
    actionNote = 'Added +5 points';
    msgEl.textContent = 'ArrowUp pressed — added 5 points.';
  } else if (rawKey === 'Escape') {
    actionNote = 'Reset status message';
    msgEl.textContent = 'Escape pressed — status message reset.';
  } else if (isSpace) {
    msgEl.textContent = 'Space detected — skipped adding a row to the table.';
    return;
  } else {
    actionNote = `Pressed "${label}"`;
    msgEl.textContent = `You pressed "${label}".`;
  }

  count += 1;
  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td>${count}</td>
    <td>${label}</td>
    <td>${actionNote}</td>
  `;
  logBody.prepend(tr);
}

// Handle clicks on simulated key buttons
btnGroup.addEventListener('click', (e) => {
  const key = e.target?.dataset?.key;
  if (key !== undefined) {
    triggerKey(key);
  }
});

// Handle physical keyboard presses
window.addEventListener('keydown', (e) => {
  triggerKey(e.key);
});

// Reset state and table
resetBtn.addEventListener('click', () => {
  points = 0;
  count = 0;
  lastKeyEl.textContent = 'None';
  pointsEl.textContent = '0';
  msgEl.textContent = 'No key or button pressed yet.';
  logBody.innerHTML = '';
});