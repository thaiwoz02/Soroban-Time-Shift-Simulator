"use client";
import { useState } from "react";
import { fastForward, rewind, resetTime, setTime } from "../lib/api";
import { format } from "date-fns";

interface Props {
  simulatedTime: number;
  onUpdate: () => void;
}

export default function TimeControls({ simulatedTime, onUpdate }: Props) {
  const [seconds, setSeconds] = useState(3600);
  const [customTs, setCustomTs] = useState("");

  const handle = async (fn: () => Promise<unknown>) => {
    await fn();
    onUpdate();
  };

  return (
    <div className="bg-soroban-card rounded-xl p-6 space-y-4">
      <h2 className="text-lg font-semibold text-soroban-accent">Time Controls</h2>

      <div className="text-sm text-soroban-muted">
        Simulated Time:{" "}
        <span className="text-white font-mono">
          {format(new Date(simulatedTime * 1000), "yyyy-MM-dd HH:mm:ss")}
        </span>
      </div>

      <div className="flex gap-2 items-center">
        <input
          type="number"
          value={seconds}
          onChange={(e) => setSeconds(Number(e.target.value))}
          className="bg-soroban-dark border border-slate-600 rounded px-3 py-1 w-32 text-sm"
        />
        <span className="text-soroban-muted text-sm">seconds</span>
      </div>

      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => handle(() => fastForward(seconds))}
          className="bg-soroban-accent hover:opacity-80 text-white px-4 py-2 rounded text-sm"
        >
          ⏩ Fast Forward
        </button>
        <button
          onClick={() => handle(() => rewind(seconds))}
          className="bg-slate-600 hover:opacity-80 text-white px-4 py-2 rounded text-sm"
        >
          ⏪ Rewind
        </button>
        <button
          onClick={() => handle(() => resetTime())}
          className="bg-red-700 hover:opacity-80 text-white px-4 py-2 rounded text-sm"
        >
          ↺ Reset
        </button>
      </div>

      <div className="flex gap-2 items-center">
        <input
          type="text"
          placeholder="Unix timestamp"
          value={customTs}
          onChange={(e) => setCustomTs(e.target.value)}
          className="bg-soroban-dark border border-slate-600 rounded px-3 py-1 w-40 text-sm"
        />
        <button
          onClick={() => handle(() => setTime(Number(customTs)))}
          className="bg-slate-700 hover:opacity-80 text-white px-4 py-2 rounded text-sm"
        >
          Set Time
        </button>
      </div>
    </div>
  );
}
