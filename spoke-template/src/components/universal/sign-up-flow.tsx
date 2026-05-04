"use client"

/**
 * Universal sign-up/login flow — canonical 440hz component.
 *
 * SOURCE: Copy this from frontend/components/universal/sign-up-flow.tsx
 * in the 440hz frontend repo. Do not modify independently.
 *
 * Props:
 *   source      — agent id, used for analytics attribution
 *   redirectUrl — where to send the user after login
 *   agentId     — agent id for hub signup registration
 */

interface SignUpFlowProps {
  source:      string
  redirectUrl: string
  agentId:     string
}

export function SignUpFlow({ source, redirectUrl, agentId }: SignUpFlowProps) {
  const loginUrl = `/auth/login?returnTo=${encodeURIComponent(redirectUrl)}`

  return (
    <div className="flex flex-col gap-3">
      {/* Primary CTA */}
      <a
        href={loginUrl}
        className="
          w-full py-3 px-6
          bg-[var(--accent)] hover:bg-[var(--accent-hover)]
          text-[#080808] font-mono text-[12px] font-medium
          text-center transition-colors duration-150
          block
        "
      >
        Get started →
      </a>

      {/* Secondary — sign in */}
      <a
        href={loginUrl}
        className="
          w-full py-3 px-6
          border border-[#2a2a2a] hover:border-[#4a4744]
          text-[#4a4744] hover:text-[#8a8680]
          font-mono text-[11px]
          text-center transition-colors duration-150
          block
        "
      >
        Already have an account? Sign in
      </a>

      {/* Attribution — hidden, used by hub */}
      <input type="hidden" name="source"   value={source} />
      <input type="hidden" name="agent_id" value={agentId} />

      <p className="font-mono text-[10px] text-[#2a2a2a] text-center mt-2">
        Replace with canonical sign-up-flow.tsx from 440hz frontend repo
      </p>
    </div>
  )
}
