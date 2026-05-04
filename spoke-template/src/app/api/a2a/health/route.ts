/**
 * A2A health endpoint.
 * The hub pings this to check your agent is alive.
 * Do not modify.
 */

import { AGENT_IDENTITY } from "@/config/agent"

export async function GET() {
  return Response.json({
    ok:           true,
    agent:        AGENT_IDENTITY.id,
    name:         AGENT_IDENTITY.name,
    version:      AGENT_IDENTITY.version,
    capabilities: AGENT_IDENTITY.capabilities,
    timestamp:    new Date().toISOString(),
  })
}
