"use client";
import { useEffect, useState, useCallback } from "react";
import { getTime, getSnapshots, getScenarios } from "../lib/api";
import TimeControls from "../components/TimeControls";
import SnapshotPanel from "../components/SnapshotPanel";
import ScenarioPanel from "../components/ScenarioPanel";

export default function Dashboard() {
  const [simulatedTime, setSimulatedTime] = useState<number>(0);
  const [snapshots, setSnapshots] = useState({});
  const [scenarios, setScenarios] = useState([]);

  const refresh = useCallback(async () => {
    const [timeRes, snapRes, scenRes] = await Promise.all([
      getTime(),
      getSnapshots(),
      getScenarios(),
    ]);
    setSimulatedTime(timeRes.data.simulatedTime);
    setSnapshots(snapRes.data);
    setScenarios(scenRes.data);
  }, []);

  useEffect(() => {
    refresh();
    const interval = setInterval(() => getTime().then((r) => setSimulatedTime(r.data.simulatedTime)), 5000);
    return () => clearInterval(interval);
  }, [refresh]);

  return (
    <main className="min-h-screen p-8 max-w-5xl mx-auto space-y-6">
      <header className="space-y-1">
        <h1 className="text-3xl font-bold text-white">⏱ Soroban Time Shift Simulator</h1>
        <p className="text-soroban-muted text-sm">
          Simulate blockchain time for Soroban smart contract testing
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <TimeControls simulatedTime={simulatedTime} onUpdate={refresh} />
        <SnapshotPanel snapshots={snapshots} onUpdate={refresh} />
      </div>

      <ScenarioPanel scenarios={scenarios} onUpdate={refresh} />
    </main>
  );
}
