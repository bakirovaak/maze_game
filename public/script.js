const canvas = document.getElementById('maze');
const ctx = canvas.getContext('2d');

const cols = 20, rows = 20, cellSize = 32;
canvas.width = cols * cellSize;
canvas.height = rows * cellSize;

let grid = [];
let walls = [];
let visited = [];
let traps = [];
let reward = { x: cols - 1, y: rows - 1 };
let player = { x: 0, y: 0, path: [] };

// загрузка изображений
const floorImg = new Image();
floorImg.src = 'img/Brick_01_L-256x128.png';
const wallImg = new Image();
wallImg.src = 'img/Dungeon_brick_wall_blue.png.png';
const playerImg = new Image();
playerImg.src = 'img/Dude_Monster.png';

// звуки
const stepSound = document.getElementById('step-sound');
const trapSound = document.getElementById('trap-sound');
const winSound = document.getElementById('win-sound');

// создание сетки
for (let y = 0; y < rows; y++) {
  grid[y] = [];
  for (let x = 0; x < cols; x++) {
    grid[y][x] = { x, y, walls: [true, true, true, true], visited: false };
  }
}

// Прим
function addWalls(cell) {
  const { x, y } = cell;
  const dirs = [
    [x, y - 1],
    [x + 1, y],
    [x, y + 1],
    [x - 1, y],
  ];
  for (let [nx, ny] of dirs) {
    if (nx >= 0 && ny >= 0 && nx < cols && ny < rows) {
      const neighbor = grid[ny][nx];
      if (!neighbor.visited) walls.push([cell, neighbor]);
    }
  }
}

let start = grid[Math.floor(Math.random() * rows)][Math.floor(Math.random() * cols)];
start.visited = true;
visited.push(start);
addWalls(start);

while (walls.length > 0) {
  const randomIndex = Math.floor(Math.random() * walls.length);
  const [cellA, cellB] = walls.splice(randomIndex, 1)[0];
  if (cellA.visited && cellB.visited) continue;
  const a = cellA.visited ? cellA : cellB;
  const b = cellA.visited ? cellB : cellA;
  removeWalls(a, b);
  b.visited = true;
  visited.push(b);
  addWalls(b);
}

function removeWalls(a, b) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  if (dx === 1) { a.walls[1] = false; b.walls[3] = false; }
  if (dx === -1) { a.walls[3] = false; b.walls[1] = false; }
  if (dy === 1) { a.walls[2] = false; b.walls[0] = false; }
  if (dy === -1) { a.walls[0] = false; b.walls[2] = false; }
}

// ловушки
for (let i = 0; i < 8; i++) {
  traps.push({
    x: Math.floor(Math.random() * cols),
    y: Math.floor(Math.random() * rows)
  });
}

document.addEventListener('keydown', movePlayer);

function movePlayer(e) {
  const { x, y } = player;
  const cell = grid[y][x];
  if (e.key === 'ArrowUp' && !cell.walls[0] && y > 0) player.y--;
  if (e.key === 'ArrowRight' && !cell.walls[1] && x < cols - 1) player.x++;
  if (e.key === 'ArrowDown' && !cell.walls[2] && y < rows - 1) player.y++;
  if (e.key === 'ArrowLeft' && !cell.walls[3] && x > 0) player.x--;

  stepSound.currentTime = 0;
  stepSound.play();

  player.path.push({ x: player.x, y: player.y, time: Date.now() });

  if (traps.some(t => t.x === player.x && t.y === player.y)) {
    trapSound.play();
    alert('💀 Ловушка! Возврат к началу.');
    player = { x: 0, y: 0, path: [] };
  }

  if (player.x === reward.x && player.y === reward.y) {
    winSound.play();
    alert('🏆 Победа!');
  }
}

function drawMaze() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // затемнение поля
  ctx.fillStyle = 'rgba(0,0,0,0.6)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // освещение вокруг игрока
  const lightRadius = 3;
  ctx.save();
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath();
  ctx.arc(
    player.x * cellSize + cellSize / 2,
    player.y * cellSize + cellSize / 2,
    cellSize * lightRadius,
    0, Math.PI * 2
  );
  ctx.fill();
  ctx.restore();

  // отрисовка лабиринта
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const cell = grid[y][x];
      const px = x * cellSize;
      const py = y * cellSize;

      ctx.drawImage(floorImg, px, py, cellSize, cellSize);
      if (cell.walls[0]) ctx.drawImage(wallImg, px, py, cellSize, 4);
      if (cell.walls[1]) ctx.drawImage(wallImg, px + cellSize - 4, py, 4, cellSize);
      if (cell.walls[2]) ctx.drawImage(wallImg, px, py + cellSize - 4, cellSize, 4);
      if (cell.walls[3]) ctx.drawImage(wallImg, px, py, 4, cellSize);
    }
  }

  // ловушки
  traps.forEach(t => {
    ctx.fillStyle = "#e74c3c";
    ctx.fillRect(t.x * cellSize + 8, t.y * cellSize + 8, 12, 12);
  });

  // награда
  ctx.fillStyle = "#f1c40f";
  ctx.beginPath();
  ctx.arc(reward.x * cellSize + cellSize / 2, reward.y * cellSize + cellSize / 2, 6, 0, Math.PI * 2);
  ctx.fill();

  // путь игрока с плавным затуханием
  const now = Date.now();
  ctx.save();
  player.path = player.path.filter(p => now - p.time < 3000);
  ctx.shadowBlur = 10;
  ctx.shadowColor = "#3498db";
  ctx.fillStyle = "rgba(52, 152, 219, 0.4)";
  player.path.forEach(p => {
    const alpha = 1 - (now - p.time) / 3000;
    ctx.globalAlpha = alpha;
    ctx.fillRect(p.x * cellSize, p.y * cellSize, cellSize, cellSize);
  });
  ctx.restore();
  ctx.globalAlpha = 1;

  // игрок со свечением
  ctx.save();
  ctx.shadowBlur = 20;
  ctx.shadowColor = "#2ecc71";
  ctx.drawImage(playerImg, player.x * cellSize + 4, player.y * cellSize + 4, cellSize - 8, cellSize - 8);
  ctx.restore();

  requestAnimationFrame(drawMaze);
}

drawMaze();
