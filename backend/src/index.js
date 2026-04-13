require("dotenv").config();
const express = require("express");
const cors = require("cors");

const timeRoutes = require("./routes/time");
const scenarioRoutes = require("./routes/scenarios");
const snapshotRoutes = require("./routes/snapshots");

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => res.json({ status: "ok" }));

app.use("/api/time", timeRoutes);
app.use("/api/scenarios", scenarioRoutes);
app.use("/api/snapshots", snapshotRoutes);

app.listen(PORT, () => {
  console.log(`Soroban Time Shift backend running on port ${PORT}`);
});
