# Agent Development Guide

Step-by-step guide to building a spoke agent from this template.

## Step 1 — Fork and clone

Fork `440hz/spoke-template` on GitHub.
Name your fork `440hz/agent-{your-agent-name}`.
Clone locally.

## Step 2 — Install and setup

```bash
npm install
cp .env.local.example .env.local
npm run setup
```

The setup script will:
- Ask for your agent name and ID
- Create an Auth0 app on the 440hz tenant
- Write credentials to .env.local automatically

Then add the hub secrets to .env.local:
```
NEMO_HUB_SECRET=<ask Steve>
NEMO_A2A_SECRET=<ask Steve>
```

## Step 3 — Fill in agent identity

Edit `src/config/agent.ts`:

```ts
export const AGENT_IDENTITY = {
  id:          "my-agent",        // ← change
  name:        "My Agent",        // ← change
  description: "What I do.",      // ← change
  category:    "diagnostic",      // ← change
  accentColor: "#d4a853",         // ← change (hex colour)
  persona: {
    greeting: "Hello.",           // ← change
    // ...
  },
  capabilities: [
    "my_capability",              // ← add yours
  ],
  acceptedActions: [
    "ping",           // required — do not remove
    "get_status",     // required — do not remove
    "my_action",      // ← add yours
  ],
}
```

## Step 4 — Add your accent colour

In `src/app/globals.css`, update:

```css
:root {
  --accent: #d4a853;   /* ← change to your agent's colour */
}
```

440hz agent colour palette:
- Syntax:     #d4a853 (amber)
- Vince Vega: #8B1A2E (burgundy)
- Discovery:  #6366f1 (indigo) — reserved
- Design:     #ec4899 (pink)   — reserved

## Step 5 — Copy canonical sign-up-flow

Replace `src/components/universal/sign-up-flow.tsx` with the
canonical version from `440hz/frontend`:

```bash
# From your fork directory:
cp ../frontend/src/components/universal/sign-up-flow.tsx \
   src/components/universal/sign-up-flow.tsx
```

## Step 6 — Add your widgets

1. Create widget files in `src/components/canvas/widgets/`
2. Use `_EXAMPLE_hub-health.tsx` as the reference pattern
3. Add widget definitions to `DEFAULT_WIDGETS` in `src/app/canvas/page.tsx`
4. Add `case "your-widget":` to the `renderWidget` switch

Widget sizes:
- `sm` — 1 col × 1 row (min 200px tall)
- `md` — 1 col × 2 rows (min 420px tall)
- `lg` — 2 cols × 1 row (min 200px tall)
- `xl` — 2 cols × 2 rows (min 420px tall)

## Step 7 — Add your pipeline (A2A actions)

1. Add your action names to `acceptedActions` in `src/config/agent.ts`
2. Add handler cases to `src/app/api/a2a/tasks/route.ts`
3. Add hub communication functions to `src/lib/hub.ts`

## Step 8 — Add agent-specific env vars

1. Add new required vars to `AGENT_REQUIRED` in `scripts/validate-env.mjs`
2. Document them in `.env.local.example`

## Step 9 — Deploy to Vercel

```bash
vercel deploy
```

The `vercel.json` already configures London (lhr1) region.

After deploying, register with the hub by adding to NeMo's `.env`:
```
AGENT_MY_AGENT_URL=https://my-agent.440hz.uk
```

## File structure

```
spoke-template/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/[auth0]/route.ts   # Auth0 handler
│   │   │   ├── a2a/
│   │   │   │   ├── health/route.ts     # Hub health check
│   │   │   │   └── tasks/route.ts      # Hub task handler ← ADD YOUR ACTIONS
│   │   │   ├── hub/health/route.ts     # Proxy for widget
│   │   │   └── signup/route.ts         # Signup proxy
│   │   ├── canvas/page.tsx             # ← ADD YOUR WIDGETS
│   │   ├── page.tsx                    # Landing page
│   │   ├── layout.tsx
│   │   └── globals.css                 # ← UPDATE --accent
│   ├── components/
│   │   ├── canvas/
│   │   │   ├── canvas-grid.tsx         # DnD grid — do not modify
│   │   │   ├── widget-wrapper.tsx      # Widget shell — do not modify
│   │   │   └── widgets/
│   │   │       └── _EXAMPLE_hub-health.tsx  # ← reference, then delete
│   │   ├── ui/
│   │   │   └── status-dot.tsx
│   │   └── universal/
│   │       └── sign-up-flow.tsx        # ← copy from 440hz/frontend
│   ├── config/
│   │   └── agent.ts                    # ← FILL THIS IN FIRST
│   ├── lib/
│   │   ├── auth0.ts                    # Auth0 client — do not modify
│   │   ├── hub.ts                      # Hub client ← ADD YOUR HUB FNS
│   │   ├── session.ts                  # Server session — do not modify
│   │   ├── types.ts                    # Types ← ADD YOUR TYPES
│   │   └── use-session.ts              # Client hook — do not modify
│   └── middleware.ts                   # Auth middleware — do not modify
├── scripts/
│   ├── setup.mjs                       # Auth0 setup wizard
│   └── validate-env.mjs                # ← ADD YOUR REQUIRED VARS
├── .env.local.example                  # ← DOCUMENT YOUR VARS HERE
├── vercel.json
└── package.json
```

## What NOT to add to a spoke

Spokes should stay thin. Route all enterprise capabilities through the hub:

| Don't add to spoke        | Use hub action instead          |
|---------------------------|---------------------------------|
| Anthropic/OpenAI SDK      | `hub_llm_call`                  |
| Slack SDK                 | `hub_slack_send`                |
| Neo4j driver              | `hub_graph_query`               |
| Stripe SDK                | `hub_billing_*`                 |
| Auth0 Management API      | `hub_user_*`                    |

If you need a new hub capability, ask Steve to add a hub action.
