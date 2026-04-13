const express = require("express");
const router = express.Router();
const engine = require("../simulator/timeEngine");

// GET current simulated time
router.get("/", (req, res) => {
  res.json({ simulatedTime: engine.getCurrentSimulatedTime() });
});

// POST fast-forward by seconds
router.post("/fast-forward", (req, res) => {
  const { seconds } = req.body;
  if (!seconds || isNaN(seconds)) return res.status(400).json({ error: "seconds required" });
  const newTime = engine.fastForward(Number(seconds));
  res.json({ simulatedTime: newTime });
});

// POST rewind by seconds
router.post("/rewind", (req, res) => {
  const { seconds } = req.body;
  if (!seconds || isNaN(seconds)) return res.status(400).json({ error: "seconds required" });
  const newTime = engine.rewind(Number(seconds));
  res.json({ simulatedTime: newTime });
});

// POST set to specific timestamp
router.post("/set", (req, res) => {
  const { timestamp } = req.body;
  if (!timestamp || isNaN(timestamp)) return res.status(400).json({ error: "timestamp required" });
  const newTime = engine.setTime(Number(timestamp));
  res.json({ simulatedTime: newTime });
});

// POST reset to real time
router.post("/reset", (req, res) => {
  const newTime = engine.resetTime();
  res.json({ simulatedTime: newTime });
});

module.exports = router;
