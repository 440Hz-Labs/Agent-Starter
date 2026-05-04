"use client"

/**
 * Landing page.
 *
 * Logged out: shows sign-up flow
 * Logged in:  redirects to /canvas
 *
 * Update the hero copy for your agent.
 */

import { useEffect }      from "react"
import { useRouter }      from "next/navigation"
import { useSession }     from "@/lib/use-session"
import { AGENT_IDENTITY } from "@/config/agent"
import { SignUpFlow }     from "@/components/universal/sign-up-flow"

export default function HomePage() {
  const router               = useRouter()
  const { session, loading } = useSession()

  useEffect(() => {
    if (!loading && session) router.push("/canvas")
  }, [session, loading, router])

  if (loading) return null
  if (session)  return null  // redirecting

  return (
    <div className="min-h-screen bg-[#080808] flex items-center
                    justify-center px-6">

      {/* Ambient glow */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(
            ellipse 800px 600px at 50% 40%,
            ${AGENT_IDENTITY.accentColor}06 0%,
            transparent 70%
          )`,
        }}
      />

      <div className="relative z-10 w-full max-w-md">

        {/* Agent wordmark */}
        <div className="mb-12 text-center">
          <p className="font-mono text-[10px] tracking-[0.2em]
                        uppercase text-[#4a4744] mb-3">
            440hz · Agent platform
          </p>
          <h1
            className="font-display italic font-light text-5xl
                       leading-none mb-2"
            style={{ color: AGENT_IDENTITY.accentColor }}
          >
            {AGENT_IDENTITY.name}
          </h1>
          {/* ── UPDATE THIS COPY FOR YOUR AGENT ── */}
          <p className="font-mono text-[11px] text-[#4a4744]
                        leading-relaxed mt-3">
            {AGENT_IDENTITY.description}
          </p>
        </div>

        {/* Sign-up flow */}
        <SignUpFlow
          source={AGENT_IDENTITY.id}
          redirectUrl={`${process.env.NEXT_PUBLIC_APP_URL ?? ""}/canvas`}
          agentId={AGENT_IDENTITY.id}
        />

      </div>
    </div>
  )
}
