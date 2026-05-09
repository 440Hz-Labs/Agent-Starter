/**
 * Auth0 v4 server-side session.
 * Maps Auth0 token claims to the shared Session interface.
 * Do not modify — shared pattern across all spokes.
 */

import { auth0 } from "@/lib/auth0"
import type { Session } from "@/lib/types"

const NAMESPACE = process.env.AUTH0_NAMESPACE ?? "https://440hz.uk"

export async function getServerSession(): Promise<Session | null> {
  try {
    const session = await auth0.getSession()
    if (!session?.user) return null

    const user     = session.user
    const roles    = (user[`${NAMESPACE}/roles`]     as string[]) ?? []
    const clientId = (user[`${NAMESPACE}/client_id`] as string)  ?? ""
    const tier     = (user[`${NAMESPACE}/tier`]      as string)  ?? "starter"

    return {
      client_id:   clientId || slugify(user.email ?? ""),
      client_name: user.name  ?? user.email ?? "User",
      email:       user.email ?? "",
      tier:        tier as Session["tier"],
      role:        roles.includes("admin") ? "admin" : "client",
    }
  } catch {
    return null
  }
}

function slugify(email: string): string {
  return (email.split("@")[0] ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "-")
    .slice(0, 20)
}
