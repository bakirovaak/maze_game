export function startGame(player) {
  const canvas = document.getElementById("mazeCanvas");
  const ctx = canvas.getContext("2d");

  const rows = 10;
  const cols = 10;
  const size = 40;

  canvas.width = cols * size;
  canvas.height = rows * size;

  const playerColor = player === "player1" ? "lime" : "cyan";
  const finishColor = "gold";

  let x = 0;
  let y = 0;
  const finish = { x: cols - 1, y: rows - 1 };
  let path = [];

  // Генерация лабиринта (простая)
  const maze = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => Math.random() > 0.8 ? 1 : 0)
  );
  maze[0][0] = 0;
  maze[finish.y][finish.x] = 0;

  function drawMaze() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (maze[r][c] === 1) {
          ctx.fillStyle = "#333";
          ctx.fillRect(c * size, r * size, size, size);
        }
      }
    }

    // Путь
    path.forEach(p => {
      ctx.fillStyle = "rgba(255,255,255,0.2)";
      ctx.fillRect(p.x * size, p.y * size, size, size);
    });

    // Финиш
    ctx.fillStyle = finishColor;
    ctx.fillRect(finish.x * size, finish.y * size, size, size);

    // Игрок
    ctx.fillStyle = playerColor;
    ctx.fillRect(x * size, y * size, size, size);
  }

  drawMaze();

  async function checkWinner() {
    const res = await fetch("/winner");
    const data = await res.json();
    if (data.winner) {
      document.getElementById("status").textContent =
        data.winner === player ? "🎉 Ты выиграл!" : `❌ Победил ${data.winner}`;
      window.removeEventListener("keydown", move);
    }
  }

  async function move(e) {
    let newX = x;
    let newY = y;

    if (e.key === "ArrowUp") newY--;
    else if (e.key === "ArrowDown") newY++;
    else if (e.key === "ArrowLeft") newX--;
    else if (e.key === "ArrowRight") newX++;

    if (
      newX >= 0 &&
      newY >= 0 &&
      newX < cols &&
      newY < rows &&
      maze[newY][newX] === 0
    ) {
      x = newX;
      y = newY;
      path.push({ x, y });
      drawMaze();

      if (x === finish.x && y === finish.y) {
        await fetch("/win", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ player }),
        });
      }
    }
  }

  window.addEventListener("keydown", move);
  setInterval(checkWinner, 500);
}
