/**
 * ═══════════════════════════════════════════════════════════════
 * AGENT CONFIGURATION — fill this in for your spoke agent
 * ═══════════════════════════════════════════════════════════════
 *
 * This file defines your agent's identity in the 440hz stack.
 * The hub reads this via A2A to know what your agent can do.
 *
 * Steps:
 *   1. Change id, name, description, category
 *   2. List your agent's capabilities
 *   3. Set your accent colour (hex)
 *   4. Define your persona (used in UI copy)
 *   5. List the A2A actions your agent accepts
 */

export const AGENT_IDENTITY = {

  // ── Identity ────────────────────────────────────────────────
  // slug format: lowercase, hyphens only e.g. "vince-vega"
  id:          "my-agent",
  name:        "My Agent",
  version:     process.env.AGENT_VERSION ?? "0.1.0",
  description: "What this agent does in one sentence.",

  // category: "diagnostic" | "research" | "creative" |
  //           "build" | "gtm" | "delivery"
  category:    "diagnostic" as const,

  // tier: minimum subscription tier to access this agent
  // "starter" | "growth" | "enterprise"
  tier: "starter" as const,

  // ── Visual ──────────────────────────────────────────────────
  // Each agent has a unique accent colour
  // This is set in CSS as --accent in globals.css too
  accentColor: "#d4a853",  // amber — change this

  // ── Persona ─────────────────────────────────────────────────
  // How your agent speaks in the UI
  // Keep it consistent with the agent's character
  persona: {
    greeting:   "Hello. How can I help?",
    thinking:   "Working on it...",
    confirming: "Are you sure?",
    complete:   "Done.",
    error:      "Something went wrong.",
  },

  // ── Capabilities ────────────────────────────────────────────
  // What this agent can do — declared to the hub
  capabilities: [
    "example_capability",
    // add your capabilities here
  ] as const,

  // ── Hub connection ──────────────────────────────────────────
  // Do not change these — they read from env
  hub: {
    url:       process.env.NEMO_HUB_URL    ?? "http://localhost:8000",
    secret:    process.env.NEMO_HUB_SECRET ?? "",
    a2aSecret: process.env.NEMO_A2A_SECRET ?? "",
  },

  // ── A2A endpoints ───────────────────────────────────────────
  // These are the endpoints the hub calls on your agent
  // Do not change these
  a2a: {
    health: "/api/a2a/health",
    tasks:  "/api/a2a/tasks",
  },

  // ── Accepted A2A actions ────────────────────────────────────
  // Add your agent-specific actions below the defaults
  acceptedActions: [
    "ping",        // hub health check — always required
    "get_status",  // hub asks for current state — always required
    // add your agent-specific actions here:
    // "start_session",
    // "stop_session",
  ] as const,

} as const

// ── Derived types ─────────────────────────────────────────────
export type AgentCapability = typeof AGENT_IDENTITY.capabilities[number]
export type AcceptedAction  = typeof AGENT_IDENTITY.acceptedActions[number]
