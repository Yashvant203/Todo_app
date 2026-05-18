const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let tasks = [
  { id: 1, text: 'Learn React', completed: false },
  { id: 2, text: 'Build a TODO app', completed: false }
];
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

app.post("/tasks", (req, res) => {
  const newTask = { id: Date.now(), text: req.body.text, completed: false };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

app.delete("/tasks/:id", (req, res) => {
  tasks = tasks.filter(t => t.id !== parseInt(req.params.id));
  res.status(204).send();
});

app.put("/tasks/:id", (req, res) => {
  tasks = tasks.map(t =>
    t.id === parseInt(req.params.id) ? { ...t, completed: !t.completed } : t
  );
  res.json(tasks.find(t => t.id === parseInt(req.params.id)));
});

app.get("/", (req, res) => {
  res.json({ message: "Backend running" });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
