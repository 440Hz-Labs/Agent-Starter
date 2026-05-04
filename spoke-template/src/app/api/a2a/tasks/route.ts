/**
 * A2A tasks endpoint.
 * The hub sends tasks to your agent here.
 *
 * Base actions (ping, get_status) are handled automatically.
 * Add your agent-specific action handlers in the switch below.
 */

import { NextRequest }    from "next/server"
import { AGENT_IDENTITY } from "@/config/agent"
import type { A2ATask }   from "@/lib/types"

const A2A_SECRET = process.env.NEMO_A2A_SECRET ?? ""

export async function POST(req: NextRequest) {
  const secret = req.headers.get("x-a2a-secret")
  if (!secret || secret !== A2A_SECRET) {
    return Response.json(
      { ok: false, error: "Unauthorized" },
      { status: 401 }
    )
  }

  const task: A2ATask = await req.json()
  const timestamp     = new Date().toISOString()

  if (task.to !== AGENT_IDENTITY.id) {
    return Response.json({
      ok:    false,
      error: `Task addressed to '${task.to}' — this is ${AGENT_IDENTITY.id}`,
      timestamp,
    }, { status: 400 })
  }

  // ── Base action handlers — do not modify ──────────────────
  switch (task.action) {

    case "ping":
      return Response.json({ ok: true, message: "pong", timestamp })

    case "get_status":
      return Response.json({
        ok:      true,
        status:  "idle",
        agent:   AGENT_IDENTITY.id,
        version: AGENT_IDENTITY.version,
        timestamp,
      })

    // ── Agent-specific actions — add yours here ────────────
    // case "start_session":
    //   // your handler
    //   break

    default:
      return Response.json({
        ok:    false,
        error: `Unknown action: ${task.action}`,
        timestamp,
      }, { status: 400 })
  }
}
