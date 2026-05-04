/**
 * Signup proxy — forwards to NeMo hub.
 * Do not modify.
 */

import { NextRequest } from "next/server"

const HUB_URL    = process.env.NEMO_HUB_URL    ?? "http://localhost:8000"
const HUB_SECRET = process.env.NEMO_HUB_SECRET ?? ""

export async function POST(req: NextRequest) {
  const body = await req.json()

  try {
    const res = await fetch(`${HUB_URL}/signup`, {
      method:  "POST",
      headers: {
        "Content-Type":  "application/json",
        "x-hub-secret":  HUB_SECRET,
      },
      body: JSON.stringify(body),
    })
    const data = await res.json()
    return Response.json(data, { status: res.status })
  } catch {
    return Response.json(
      { ok: false, error: "Hub unreachable" },
      { status: 502 }
    )
  }
}
