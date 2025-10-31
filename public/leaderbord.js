function getResults() {
  return JSON.parse(localStorage.getItem('leaderboard')) || [];
}

function saveResult(name, time) {
  const results = getResults();
  results.push({ name, time });
  results.sort((a, b) => a.time - b.time);
  localStorage.setItem('leaderboard', JSON.stringify(results));
}

function renderLeaderboard() {
  const tbody = document.querySelector('#leaderboard tbody');
  tbody.innerHTML = '';
  const results = getResults();
  results.forEach((r, i) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${r.name}</td>
      <td>${r.time.toFixed(2)}</td>
      <td><button onclick="deleteResult(${i})">Удалить</button></td>
    `;
    tbody.appendChild(tr);
  });
}

function deleteResult(index) {
  const results = getResults();
  results.splice(index, 1);
  localStorage.setItem('leaderboard', JSON.stringify(results));
  renderLeaderboard();
}
