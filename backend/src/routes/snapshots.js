const express = require("express");
const router = express.Router();
const engine = require("../simulator/timeEngine");

// GET all snapshots
router.get("/", (req, res) => {
  res.json(engine.listSnapshots());
});

// POST save snapshot
router.post("/save", (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: "name required" });
  const snapshot = engine.saveSnapshot(name);
  res.json(snapshot);
});

// POST restore snapshot
router.post("/restore", (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: "name required" });
  try {
    const simulatedTime = engine.restoreSnapshot(name);
    res.json({ simulatedTime });
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
});

module.exports = router;
