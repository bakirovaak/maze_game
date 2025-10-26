let gameMode = "single";
let players = [];
let maze = [];
let cellSize = 20;
let rows, cols;
let ctx;
let currentPlayer = 0;

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function startGameMode(mode) {
  gameMode = mode;
  document.querySelector(".duo-only").classList.toggle("hidden", mode === "single");
  showScreen("registration-screen");
}

function registerPlayers() {
  const p1 = document.getElementById("player1").value || "Игрок 1";
  const p2 = document.getElementById("player2").value || "Игрок 2";
  players = gameMode === "duo" ? [
    { name: p1, color: "red", x: 0, y: 0 },
    { name: p2, color: "blue", x: 0, y: 0 }
  ] : [
    { name: p1, color: "lime", x: 0, y: 0 }
  ];
  showScreen("difficulty-screen");
}

function startGame(difficulty) {
  showScreen("game-screen");

  const canvas = document.getElementById("maze");
  ctx = canvas.getContext("2d");

  // Размер зависит от сложности
  if (difficulty === "easy") { rows = cols = 15; }
  if (difficulty === "medium") { rows = cols = 25; }
  if (difficulty === "hard") { rows = cols = 35; }

  cellSize = canvas.width / cols;
  generateMaze();
  drawMaze();
  drawPlayers();

  window.addEventListener("keydown", movePlayer);
}

// Генерация лабиринта (DFS)
function generateMaze() {
  maze = Array(rows).fill().map(() => Array(cols).fill(1));
  const stack = [[0, 0]];
  maze[0][0] = 0;

  while (stack.length) {
    const [x, y] = stack[stack.length - 1];
    const neighbors = [];
    const dirs = [[0, -2], [0, 2], [-2, 0], [2, 0]];

    for (const [dx, dy] of dirs) {
      const nx = x + dx, ny = y + dy;
      if (nx >= 0 && ny >= 0 && nx < cols && ny < rows && maze[ny][nx] === 1)
        neighbors.push([nx, ny]);
    }

    if (neighbors.length) {
      const [nx, ny] = neighbors[Math.floor(Math.random() * neighbors.length)];
      maze[(y + ny) / 2][(x + nx) / 2] = 0;
      maze[ny][nx] = 0;
      stack.push([nx, ny]);
    } else stack.pop();
  }
}

function drawMaze() {
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, cols * cellSize, rows * cellSize);
  ctx.fillStyle = "white";
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      if (maze[y][x] === 1) {
        ctx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize);
      }
    }
  }
}

function drawPlayers() {
  players.forEach(p => {
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x * cellSize + cellSize / 2, p.y * cellSize + cellSize / 2, cellSize / 3, 0, Math.PI * 2);
    ctx.fill();
  });
}

function movePlayer(e) {
  const p = players[currentPlayer];
  const moves = {
    ArrowUp: [0, -1],
    ArrowDown: [0, 1],
    ArrowLeft: [-1, 0],
    ArrowRight: [1, 0],
    w: [0, -1],
    s: [0, 1],
    a: [-1, 0],
    d: [1, 0],
  };
  const move = moves[e.key];
  if (!move) return;

  const [dx, dy] = move;
  const nx = p.x + dx, ny = p.y + dy;

  if (maze[ny] && maze[ny][nx] === 0) {
    p.x = nx;
    p.y = ny;
    ctx.fillStyle = p.color + "80";
    ctx.fillRect(nx * cellSize, ny * cellSize, cellSize, cellSize);
    checkWin(p);
    drawMaze();
    drawPlayers();

    if (gameMode === "duo") currentPlayer = (currentPlayer + 1) % players.length;
  }
}

function checkWin(p) {
  if (p.x === cols - 1 && p.y === rows - 1) {
    document.getElementById("winner").textContent = `${p.name} победил! 🏆`;
    window.removeEventListener("keydown", movePlayer);
  }
}

showScreen("welcome-screen");
