let moves = 0;
const movesCounter = document.getElementById('moves');
const saveButton = document.getElementById('save');

saveButton.addEventListener('click', async () => {
  const result = { moves, date: new Date().toISOString() };
  await fetch('/results', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(result),
  });
  alert('Результат сохранён!');
});

document.addEventListener('keydown', (e) => {
  moves++;
  movesCounter.textContent = moves;
});
