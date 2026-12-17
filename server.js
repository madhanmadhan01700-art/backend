
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// GOD HAND game modes
const modes = [
  {
    id: "creator",
    name: "Creator Mode",
    description: "Create nature, life and civilisation."
  },
  {
    id: "destroyer",
    name: "Destroyer Mode",
    description: "Challenge an advanced world using God Powers."
  }
];

// Creator Mode levels
const creatorLevels = [
  { id: 1, name: "Untouched Land", objective: "Create trees, mountains, rivers and lakes." },
  { id: 2, name: "First Life", objective: "Introduce humans, animals, birds, insects and fish." },
  { id: 3, name: "Food and Survival", objective: "Develop food chains and survival systems." },
  { id: 4, name: "Rise of Civilisation", objective: "Build houses, roads, industries and transport." },
  { id: 5, name: "Beyond Earth", objective: "Expand civilisation and encounter alien life." }
];

// Destroyer Mode levels
const destroyerLevels = [
  { id: 1, name: "Advanced City", objective: "Explore a futuristic civilisation." },
  { id: 2, name: "Power Surge", objective: "Use God Powers to affect the environment." },
  { id: 3, name: "System Failure", objective: "Challenge the city's infrastructure." },
  { id: 4, name: "Last Defence", objective: "Face the civilisation's defence systems." },
  { id: 5, name: "World at the Edge", objective: "Complete the final destruction challenge." }
];

// Temporary progress storage
const playerProgress = {};

app.get("/", (req, res) => {
  res.json({
    project: "GOD HAND",
    message: "GOD HAND Backend API is running!",
    status: "Online"
  });
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "Backend is healthy." });
});

// Get game modes
app.get("/api/modes", (req, res) => {
  res.json({ success: true, modes });
});

// Get levels by mode
app.get("/api/levels", (req, res) => {
  const mode = (req.query.mode || "").toLowerCase();

  if (mode === "creator") {
    return res.json({ success: true, mode, levels: creatorLevels });
  }

  if (mode === "destroyer") {
    return res.json({ success: true, mode, levels: destroyerLevels });
  }

  return res.json({
    success: true,
    levels: {
      creator: creatorLevels,
      destroyer: destroyerLevels
    }
  });
});

// Get a particular level
app.get("/api/levels/:mode/:id", (req, res) => {
  const mode = req.params.mode.toLowerCase();
  const id = Number(req.params.id);

  const levels = mode === "creator"
    ? creatorLevels
    : mode === "destroyer"
      ? destroyerLevels
      : null;

  if (!levels) {
    return res.status(400).json({ success: false, error: "Invalid game mode." });
  }

  const level = levels.find(item => item.id === id);

  if (!level) {
    return res.status(404).json({ success: false, error: "Level not found." });
  }

  res.json({ success: true, level });
});

// Get player progress
app.get("/api/progress/:playerId", (req, res) => {
  const playerId = req.params.playerId;

  const progress = playerProgress[playerId] || {
    playerId,
    completedLevels: {
      creator: [],
      destroyer: []
    }
  };

  res.json({ success: true, progress });
});

// Save completed level
app.post("/api/progress", (req, res) => {
  const { playerId, mode, levelId } = req.body;

  if (!playerId || !["creator", "destroyer"].includes(mode) ||
      !Number.isInteger(levelId)) {
    return res.status(400).json({
      success: false,
      error: "Provide playerId, valid mode and integer levelId."
    });
  }

  const levels = mode === "creator" ? creatorLevels : destroyerLevels;

  if (!levels.some(level => level.id === levelId)) {
    return res.status(404).json({
      success: false,
      error: "Level not found."
    });
  }

  if (!playerProgress[playerId]) {
    playerProgress[playerId] = {
      playerId,
      completedLevels: {
        creator: [],
        destroyer: []
      }
    };
  }

  const completed = playerProgress[playerId].completedLevels[mode];

  if (!completed.includes(levelId)) {
    completed.push(levelId);
  }

  res.json({
    success: true,
    message: "Level progress saved.",
    progress: playerProgress[playerId]
  });
});

// Unknown route
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: "API endpoint not found."
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`GOD HAND API running on port ${PORT}`);
});
