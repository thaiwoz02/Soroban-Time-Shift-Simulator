const express = require("express");
const router = express.Router();
const { v4: uuidv4 } = require("uuid");
const engine = require("../simulator/timeEngine");

// In-memory scenario store (replace with DB for persistence)
const scenarios = {};

// GET all scenarios
router.get("/", (req, res) => {
  res.json(Object.values(scenarios));
});

// POST create scenario
router.post("/", (req, res) => {
  const { name, steps } = req.body;
  if (!name || !Array.isArray(steps)) {
    return res.status(400).json({ error: "name and steps[] required" });
  }
  const id = uuidv4();
  scenarios[id] = { id, name, steps, createdAt: Date.now() };
  res.status(201).json(scenarios[id]);
});

// POST run a scenario (executes each step sequentially)
router.post("/:id/run", async (req, res) => {
  const scenario = scenarios[req.params.id];
  if (!scenario) return res.status(404).json({ error: "Scenario not found" });

  const log = [];

  for (const step of scenario.steps) {
    const { action, value, label } = step;
    let result;

    switch (action) {
      case "fast-forward":
        result = engine.fastForward(Number(value));
        break;
      case "rewind":
        result = engine.rewind(Number(value));
        break;
      case "set-time":
        result = engine.setTime(Number(value));
        break;
      case "snapshot":
        result = engine.saveSnapshot(value);
        break;
      default:
        result = null;
    }

    log.push({ label: label || action, action, value, simulatedTime: engine.getCurrentSimulatedTime(), result });
  }

  res.json({ scenarioId: scenario.id, name: scenario.name, log });
});

module.exports = router;
