const canvas1 = document.getElementById("maze1");
const canvas2 = document.getElementById("maze2");
const ctx1 = canvas1.getContext("2d");
const ctx2 = canvas2.getContext("2d");
const winnerDiv = document.getElementById("winner");

const rows = 10;
const cols = 10;
const cellSize = 40;
canvas1.width = canvas2.width = cols * cellSize;
canvas1.height = canvas2.height = rows * cellSize;

function createPlayer(color) {
  return {
    x: 0,
    y: 0,
    path: [],
    color: color,
    finished: false
  };
}

const player1 = createPlayer("#00eaff");
const player2 = createPlayer("#ff006e");
const exit = { x: cols - 1, y: rows - 1 };

function drawMaze(ctx, player) {
  ctx.fillStyle = "#222";
  ctx.fillRect(0, 0, canvas1.width, canvas1.height);

  // путь игрока
  player.path.forEach(cell => {
    ctx.fillStyle = player.color + "55";
    ctx.fillRect(cell.x * cellSize, cell.y * cellSize, cellSize, cellSize);
  });

  // выход
  ctx.fillStyle = "#00ff66";
  ctx.fillRect(exit.x * cellSize, exit.y * cellSize, cellSize, cellSize);

  // игрок
  ctx.beginPath();
  ctx.arc(
    player.x * cellSize + cellSize / 2,
    player.y * cellSize + cellSize / 2,
    cellSize / 3,
    0,
    Math.PI * 2
  );
  ctx.fillStyle = player.color;
  ctx.fill();
}

function movePlayer(player, dx, dy) {
  if (player.finished) return;
  const oldPos = { ...player };
  player.x = Math.max(0, Math.min(cols - 1, player.x + dx));
  player.y = Math.max(0, Math.min(rows - 1, player.y + dy));

  if (oldPos.x !== player.x || oldPos.y !== player.y) {
    player.path.push(oldPos);
  }

  if (player.x === exit.x && player.y === exit.y) {
    player.finished = true;
    winnerDiv.textContent = `🏆 Победитель: ${player.color === "#00eaff" ? "Игрок 1" : "Игрок 2"}!`;
  }
}

window.addEventListener("keydown", e => {
  switch (e.key) {
    case "ArrowUp": movePlayer(player1, 0, -1); break;
    case "ArrowDown": movePlayer(player1, 0, 1); break;
    case "ArrowLeft": movePlayer(player1, -1, 0); break;
    case "ArrowRight": movePlayer(player1, 1, 0); break;
    case "w": case "W": movePlayer(player2, 0, -1); break;
    case "s": case "S": movePlayer(player2, 0, 1); break;
    case "a": case "A": movePlayer(player2, -1, 0); break;
    case "d": case "D": movePlayer(player2, 1, 0); break;
  }

  drawMaze(ctx1, player1);
  drawMaze(ctx2, player2);
});

drawMaze(ctx1, player1);
drawMaze(ctx2, player2);
