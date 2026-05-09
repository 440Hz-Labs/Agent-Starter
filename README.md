# 440hz Spoke Template

> Fork this to build a spoke agent on the 440hz platform.

## What you get

- Auth0 v4 authentication (shared 440hz tenant)
- A2A hub connection pre-wired
- Universal sign-up/login flow
- 3-column canvas with drag-and-drop widgets
- Hub health widget (working example)
- Env validation on startup
- Vercel deploy config (London, lhr1)
- Strict TypeScript

## Quick start

```bash
# 1. Fork this repo on GitHub
# 2. Clone your fork
git clone https://github.com/440hz/your-agent-name

# 3. Install
npm install

# 4. Copy env
cp .env.local.example .env.local

# 5. Run setup (creates Auth0 app, fills .env.local)
npm run setup

# 6. Add hub secrets to .env.local
# Get NEMO_HUB_SECRET and NEMO_A2A_SECRET from Steve

# 7. Fill in your agent identity
# Edit src/config/agent.ts

# 8. Start dev
npm run dev
```

## Customising your agent

See [AGENT_GUIDE.md](./AGENT_GUIDE.md) for the full guide.

## Architecture

This template is a spoke in the 440hz hub-and-spoke
agent architecture. The hub (NeMo, private) orchestrates
all spokes via A2A protocol.

```
440hz Hub (NeMo)
      ↕ A2A
Your Spoke Agent
      ↕
Neo4j Knowledge Graph
```

## Part of 440hz

440hz.uk · 
