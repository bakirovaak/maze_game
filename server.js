import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());

let gameState = {
  winner: null,
};

// Получаем победителя
app.get("/winner", (req, res) => {
  res.json({ winner: gameState.winner });
});

// Когда кто-то выигрывает
app.post("/win", (req, res) => {
  if (!gameState.winner) {
    gameState.winner = req.body.player;
    console.log(`🏆 Победил: ${gameState.winner}`);
  }
  res.json({ success: true, winner: gameState.winner });
});

// Сброс состояния игры
app.post("/reset", (req, res) => {
  gameState.winner = null;
  console.log("🔄 Игра сброшена");
  res.json({ success: true });
});

app.listen(PORT, () => console.log(`🚀 Сервер запущен: http://localhost:${PORT}`));
