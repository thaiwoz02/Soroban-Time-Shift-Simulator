"use client";
import { useState } from "react";
import { saveSnapshot, restoreSnapshot } from "../lib/api";
import { format } from "date-fns";

interface Snapshot {
  offset: number;
  simulatedTime: number;
  savedAt: number;
}

interface Props {
  snapshots: Record<string, Snapshot>;
  onUpdate: () => void;
}

export default function SnapshotPanel({ snapshots, onUpdate }: Props) {
  const [name, setName] = useState("");

  const handleSave = async () => {
    if (!name.trim()) return;
    await saveSnapshot(name.trim());
    setName("");
    onUpdate();
  };

  const handleRestore = async (key: string) => {
    await restoreSnapshot(key);
    onUpdate();
  };

  return (
    <div className="bg-soroban-card rounded-xl p-6 space-y-4">
      <h2 className="text-lg font-semibold text-soroban-accent">Snapshots</h2>

      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Snapshot name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="bg-soroban-dark border border-slate-600 rounded px-3 py-1 flex-1 text-sm"
        />
        <button
          onClick={handleSave}
          className="bg-soroban-accent hover:opacity-80 text-white px-4 py-2 rounded text-sm"
        >
          Save
        </button>
      </div>

      <ul className="space-y-2 max-h-48 overflow-y-auto">
        {Object.entries(snapshots).map(([key, snap]) => (
          <li key={key} className="flex justify-between items-center bg-soroban-dark rounded px-3 py-2 text-sm">
            <div>
              <div className="font-mono text-white">{key}</div>
              <div className="text-soroban-muted text-xs">
                {format(new Date(snap.simulatedTime * 1000), "yyyy-MM-dd HH:mm:ss")}
              </div>
            </div>
            <button
              onClick={() => handleRestore(key)}
              className="text-soroban-accent hover:underline text-xs"
            >
              Restore
            </button>
          </li>
        ))}
        {Object.keys(snapshots).length === 0 && (
          <li className="text-soroban-muted text-sm">No snapshots yet.</li>
        )}
      </ul>
    </div>
  );
}
