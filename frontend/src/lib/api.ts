import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000",
});

export const getTime = () => api.get("/api/time");
export const fastForward = (seconds: number) => api.post("/api/time/fast-forward", { seconds });
export const rewind = (seconds: number) => api.post("/api/time/rewind", { seconds });
export const setTime = (timestamp: number) => api.post("/api/time/set", { timestamp });
export const resetTime = () => api.post("/api/time/reset");

export const getSnapshots = () => api.get("/api/snapshots");
export const saveSnapshot = (name: string) => api.post("/api/snapshots/save", { name });
export const restoreSnapshot = (name: string) => api.post("/api/snapshots/restore", { name });

export const getScenarios = () => api.get("/api/scenarios");
export const createScenario = (name: string, steps: object[]) =>
  api.post("/api/scenarios", { name, steps });
export const runScenario = (id: string) => api.post(`/api/scenarios/${id}/run`);
