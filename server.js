const express = require("express");
const fs = require("fs");
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.static("public"));

// Чтение данных из data.json
const DATA_FILE = "./data.json";

function readData() {
  if (!fs.existsSync(DATA_FILE)) return [];
  return JSON.parse(fs.readFileSync(DATA_FILE));
}

function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// CRUD маршруты
app.get("/api/sessions", (req, res) => {
  res.json(readData());
});

app.post("/api/sessions", (req, res) => {
  const data = readData();
  const newSession = { id: Date.now(), ...req.body };
  data.push(newSession);
  writeData(data);
  res.status(201).json(newSession);
});

app.delete("/api/sessions/:id", (req, res) => {
  const data = readData();
  const filtered = data.filter(s => s.id != req.params.id);
  writeData(filtered);
  res.json({ message: "Deleted" });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
