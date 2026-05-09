"use client"

/**
 * Auth0 v4 client-side session hook.
 * Use in client components that need the current user.
 * Do not modify — shared pattern across all spokes.
 */

import { useUser } from "@auth0/nextjs-auth0"
import type { Session } from "@/lib/types"

const NAMESPACE = process.env.NEXT_PUBLIC_AUTH0_NAMESPACE
  ?? "https://440hz.uk"

export function useSession(): {
  session: Session | null
  loading: boolean
  error:   Error | undefined
} {
  const { user, isLoading, error } = useUser()

  if (isLoading) return { session: null, loading: true,  error: undefined }
  if (!user)     return { session: null, loading: false, error }

  const roles    = (user[`${NAMESPACE}/roles`]     as string[]) ?? []
  const clientId = (user[`${NAMESPACE}/client_id`] as string)  ?? ""
  const tier     = (user[`${NAMESPACE}/tier`]      as string)  ?? "starter"

  const session: Session = {
    client_id:   clientId || (user.email?.split("@")[0] ?? "user"),
    client_name: user.name  ?? user.email ?? "User",
    email:       user.email ?? "",
    tier:        tier as Session["tier"],
    role:        roles.includes("admin") ? "admin" : "client",
  }

  return { session, loading: false, error: error ?? undefined }
}
