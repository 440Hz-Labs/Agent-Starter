/**
 * Hub health proxy.
 * Checks NeMo hub is reachable from the browser.
 * Used by the example hub health widget.
 */

import { checkHubHealth } from "@/lib/hub"

export async function GET() {
  const health = await checkHubHealth()
  if (!health) {
    return Response.json(
      { ok: false, error: "Hub unreachable" },
      { status: 503 }
    )
  }
  return Response.json(health)
}
