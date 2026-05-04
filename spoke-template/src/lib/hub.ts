/**
 * 440hz Hub A2A client.
 *
 * This is the ONLY file in the spoke that communicates
 * with the NeMo hub. All hub calls go through here.
 *
 * Spokes never import Slack SDK, Anthropic SDK, or any
 * enterprise credentials — everything routes through the hub.
 *
 * Add your agent-specific hub functions below the base section.
 */

import { AGENT_IDENTITY }  from "@/config/agent"
import type { A2ATask, A2AResponse, HubHealth } from "@/lib/types"

const HUB_URL    = process.env.NEMO_HUB_URL    ?? "http://localhost:8000"
const HUB_SECRET = process.env.NEMO_HUB_SECRET ?? ""
const A2A_SECRET = process.env.NEMO_A2A_SECRET ?? ""

// ── A2A task factory ─────────────────────────────────────────

function makeTask(
  action:    string,
  payload:   Record<string, unknown>,
  clientId:  string,
  sessionId: string = "",
): A2ATask {
  return {
    id:        `${AGENT_IDENTITY.id}-hub-${Date.now()}`,
    from:      AGENT_IDENTITY.id,
    to:        "hub",
    action,
    payload,
    clientId,
    sessionId,
    timestamp: new Date().toISOString(),
    version:   "1.0",
  }
}

// ── Core send to hub ─────────────────────────────────────────

async function sendToHub(
  action:    string,
  payload:   Record<string, unknown>,
  clientId:  string,
  sessionId: string = "",
): Promise<A2AResponse> {
  const task      = makeTask(action, payload, clientId, sessionId)
  const timestamp = new Date().toISOString()

  try {
    const res = await fetch(`${HUB_URL}/a2a/tasks`, {
      method:  "POST",
      headers: {
        "Content-Type":  "application/json",
        "x-a2a-secret":  A2A_SECRET,
      },
      body: JSON.stringify(task),
      cache: "no-store",
    })

    if (!res.ok) {
      return {
        ok:    false,
        error: `Hub returned ${res.status}`,
        timestamp,
      }
    }

    return await res.json() as A2AResponse
  } catch (err) {
    return {
      ok:    false,
      error: err instanceof Error ? err.message : "Hub unreachable",
      timestamp,
    }
  }
}

// ════════════════════════════════════════════════════════════════
// BASE HUB FUNCTIONS — do not modify
// ════════════════════════════════════════════════════════════════

export async function checkHubHealth(): Promise<HubHealth | null> {
  try {
    const res = await fetch(`${HUB_URL}/health`, {
      headers: { "x-hub-secret": HUB_SECRET },
      cache:   "no-store",
    })
    if (!res.ok) return null
    return await res.json() as HubHealth
  } catch {
    return null
  }
}

export async function reportError(
  clientId:  string,
  sessionId: string,
  error:     string,
): Promise<A2AResponse> {
  return sendToHub("log", { error, level: "error" }, clientId, sessionId)
}

export async function logToHub(
  clientId:  string,
  message:   string,
  sessionId: string = "",
): Promise<A2AResponse> {
  return sendToHub("log", { message }, clientId, sessionId)
}

// ════════════════════════════════════════════════════════════════
// AGENT-SPECIFIC HUB FUNCTIONS — add yours below
// ════════════════════════════════════════════════════════════════

// Example:
// export async function reportSessionComplete(
//   clientId:  string,
//   sessionId: string,
//   results:   Record<string, unknown>,
// ): Promise<A2AResponse> {
//   return sendToHub("session_complete", results, clientId, sessionId)
// }
