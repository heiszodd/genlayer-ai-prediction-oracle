# GenLayer Decentralized AI News & Prediction Market Oracle

## Overview
This repository implements a **GenLayer Intelligent Contract** (Python) that powers a decentralized AI‑driven prediction market oracle. Users can create markets around any real‑world event (news, macro data releases, sports results, policy decisions, etc.), stake GEN tokens on outcomes, and have the market automatically resolved on‑chain via an off‑chain AI data pipeline.

The repo contains:
- `contract.py` – the core intelligent contract logic.
- A minimal **frontend dApp** built with React 19, Vite, and Tailwind CSS that lets users interact with the contract, create markets, view status, and claim payouts.
- Deployment scripts for GenLayer Studio and testnet.
- Basic unit tests for the contract.

## Architecture
```
User ↔ Frontend (React) ↔ GenLayer RPC ↔ Intelligent Contract (Python) ↔ Off‑chain AI Pipeline
```
- The contract stores market metadata on‑chain and triggers an off‑chain oracle service to fetch external data.
- The off‑chain service uses multi‑LLM reasoning to reach consensus on the event outcome.
- Once resolved, payouts are distributed automatically to winning stakers.

## Setup
### Prerequisites
- Node ≥ 20, npm ≥ 10
- Python ≥ 3.10
- GenLayer CLI (`genlayer`) installed and configured for the Bradbury testnet.
- An Ethereum‑compatible wallet with testnet GEN.

### Frontend
```bash
cd frontend
npm install
npm run dev   # start dev server at http://localhost:5173
```
### Contract
```bash
cd ..
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt   # (placeholder – add SDK deps when available)
```
### Deploy to GenLayer
```bash
genlayer deploy --network bradbury --contract contract.py
```
(Replace with the actual CLI command once the SDK is released.)

## Usage
1. Open the dApp, connect your wallet.
2. Click **Create Market** and fill the description, outcomes, and deadline.
3. Stake GEN on an outcome.
4. After the deadline the contract calls the oracle; the UI updates with the resolved outcome.
5. Winners can claim their rewards via the **Claim** button.

## Development
- Frontend hot‑reloading via Vite.
- Contract unit tests (`pytest contract_test.py`).
- CI workflow (GitHub Actions) runs linting and tests on push.

## License
MIT © 2026 Zodd
