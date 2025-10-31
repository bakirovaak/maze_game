export function generateMaze(size) {
  const maze = Array(size).fill().map(() => Array(size).fill(1)); // 1 - стена, 0 - путь
  const stack = [[1, 1]];
  maze[1][1] = 0;

  const directions = [
    [0, 2],
    [0, -2],
    [2, 0],
    [-2, 0]
  ];

  while (stack.length > 0) {
    const [x, y] = stack.pop();
    const shuffled = directions.sort(() => Math.random() - 0.5);
    for (let [dx, dy] of shuffled) {
      const nx = x + dx;
      const ny = y + dy;
      if (nx > 0 && ny > 0 && nx < size - 1 && ny < size - 1 && maze[nx][ny] === 1) {
        maze[nx - dx / 2][ny - dy / 2] = 0;
        maze[nx][ny] = 0;
        stack.push([nx, ny]);
      }
    }
  }

  maze[size - 2][size - 2] = 2; // выход
  return maze;
}


const screens = {
  welcome: document.getElementById('welcome-screen'),
  difficulty: document.getElementById('difficulty-screen'),
  register: document.getElementById('register-screen'),
  game: document.getElementById('game-screen'),
  leaderboard: document.getElementById('leaderboard-screen'),
};

let selectedDifficulty = 'easy';
let playerName = '';

function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove('active'));
  screens[name].classList.add('active');
}

// переход между экранами
document.getElementById('start-btn').onclick = () => showScreen('difficulty');

document.querySelectorAll('.difficulty').forEach(btn => {
  btn.onclick = () => {
    selectedDifficulty = btn.dataset.level;
    showScreen('register');
  };
});

document.getElementById('register-btn').onclick = () => {
  const nameInput = document.getElementById('player-name').value.trim();
  if (!nameInput) return alert('Введите имя!');
  playerName = nameInput;
  showScreen('game');
  startGame(selectedDifficulty, playerName);
};

// завершение игры — вызывается из game.js
function endGame(time) {
  saveResult(playerName, time);
  renderLeaderboard();
  showScreen('leaderboard');
}

document.getElementById('reset-board').onclick = () => {
  if (confirm('Очистить таблицу?')) {
    localStorage.removeItem('leaderboard');
    renderLeaderboard();
  }
};

document.getElementById('back-menu').onclick = () => showScreen('welcome');

