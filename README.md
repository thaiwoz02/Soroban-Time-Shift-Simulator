# Soroban Time Shift Simulator

A specialized development tool for simulating the passage of time within the Soroban smart contract environment. Test time-dependent contract logic—vesting schedules, expirations, recurring payments—without waiting for real-world time.

## Project Structure

```
├── frontend/       # Next.js dashboard with timeline UI
├── backend/        # Node.js/Express API server
├── contracts/      # Soroban smart contracts (Rust)
├── simulator/      # Time manipulation engine
└── docker/         # Docker environment configs
```

## Quick Start

### Prerequisites
- Node.js 18+
- Rust + Soroban CLI
- Docker & Docker Compose

### Run with Docker
```bash
docker-compose up
```

### Run locally

**Backend:**
```bash
cd backend && npm install && npm run dev
```

**Frontend:**
```bash
cd frontend && npm install && npm run dev
```

**Contracts:**
```bash
cd contracts && cargo build --target wasm32-unknown-unknown --release
```

## Features
- Fast-forward / rewind blockchain time
- Simulate specific timestamps or durations
- Scenario builder for multi-step time-based workflows
- State snapshot & replay
- Visual timeline dashboard
- Execution logs tied to time events

## Tech Stack
- **Frontend:** Next.js, Tailwind CSS
- **Backend:** Node.js, Express
- **Blockchain:** Soroban (Stellar smart contracts, Rust)
- **Simulation Engine:** Time override layer on Localnet
- **Infrastructure:** Docker
