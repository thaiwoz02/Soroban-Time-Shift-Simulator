"use client";
import { useState } from "react";
import { createScenario, runScenario } from "../lib/api";

interface Step {
  action: string;
  value: string;
  label: string;
}

interface Scenario {
  id: string;
  name: string;
  steps: Step[];
}

interface LogEntry {
  label: string;
  action: string;
  simulatedTime: number;
}

interface Props {
  scenarios: Scenario[];
  onUpdate: () => void;
}

const ACTIONS = ["fast-forward", "rewind", "set-time", "snapshot"];

export default function ScenarioPanel({ scenarios, onUpdate }: Props) {
  const [name, setName] = useState("");
  const [steps, setSteps] = useState<Step[]>([{ action: "fast-forward", value: "3600", label: "" }]);
  const [runLog, setRunLog] = useState<LogEntry[]>([]);

  const addStep = () => setSteps([...steps, { action: "fast-forward", value: "3600", label: "" }]);
  const updateStep = (i: number, field: keyof Step, val: string) => {
    const updated = [...steps];
    updated[i] = { ...updated[i], [field]: val };
    setSteps(updated);
  };

  const handleCreate = async () => {
    if (!name.trim()) return;
    await createScenario(name.trim(), steps);
    setName("");
    setSteps([{ action: "fast-forward", value: "3600", label: "" }]);
    onUpdate();
  };

  const handleRun = async (id: string) => {
    const res = await runScenario(id);
    setRunLog(res.data.log);
    onUpdate();
  };

  return (
    <div className="bg-soroban-card rounded-xl p-6 space-y-4">
      <h2 className="text-lg font-semibold text-soroban-accent">Scenarios</h2>

      <div className="space-y-2">
        <input
          type="text"
          placeholder="Scenario name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="bg-soroban-dark border border-slate-600 rounded px-3 py-1 w-full text-sm"
        />
        {steps.map((step, i) => (
          <div key={i} className="flex gap-2 flex-wrap">
            <select
              value={step.action}
              onChange={(e) => updateStep(i, "action", e.target.value)}
              className="bg-soroban-dark border border-slate-600 rounded px-2 py-1 text-sm"
            >
              {ACTIONS.map((a) => <option key={a}>{a}</option>)}
            </select>
            <input
              type="text"
              placeholder="value"
              value={step.value}
              onChange={(e) => updateStep(i, "value", e.target.value)}
              className="bg-soroban-dark border border-slate-600 rounded px-2 py-1 w-24 text-sm"
            />
            <input
              type="text"
              placeholder="label (optional)"
              value={step.label}
              onChange={(e) => updateStep(i, "label", e.target.value)}
              className="bg-soroban-dark border border-slate-600 rounded px-2 py-1 flex-1 text-sm"
            />
          </div>
        ))}
        <div className="flex gap-2">
          <button onClick={addStep} className="text-soroban-muted text-sm hover:text-white">+ Add Step</button>
          <button onClick={handleCreate} className="bg-soroban-accent hover:opacity-80 text-white px-4 py-1 rounded text-sm ml-auto">
            Create
          </button>
        </div>
      </div>

      <ul className="space-y-2">
        {scenarios.map((s) => (
          <li key={s.id} className="flex justify-between items-center bg-soroban-dark rounded px-3 py-2 text-sm">
            <span className="text-white">{s.name}</span>
            <button onClick={() => handleRun(s.id)} className="bg-green-700 hover:opacity-80 text-white px-3 py-1 rounded text-xs">
              ▶ Run
            </button>
          </li>
        ))}
      </ul>

      {runLog.length > 0 && (
        <div className="bg-soroban-dark rounded p-3 text-xs font-mono space-y-1 max-h-40 overflow-y-auto">
          <div className="text-soroban-muted mb-1">Execution Log</div>
          {runLog.map((entry, i) => (
            <div key={i} className="text-green-400">
              [{entry.label}] → {new Date(entry.simulatedTime * 1000).toISOString()}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
