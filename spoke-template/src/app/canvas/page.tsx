"use client"

/**
 * Canvas page — the main workspace for your spoke agent.
 *
 * Replace DEFAULT_WIDGETS with your agent's widgets.
 * Replace the renderWidget switch with your widget components.
 */

import { useEffect }       from "react"
import { useRouter }       from "next/navigation"
import { useSession }      from "@/lib/use-session"
import { AGENT_IDENTITY }  from "@/config/agent"
import { CanvasGrid }      from "@/components/canvas/canvas-grid"
import { StatusDot }       from "@/components/ui/status-dot"
import { HubHealthWidget } from "@/components/canvas/widgets/_EXAMPLE_hub-health"
import type { Widget }     from "@/lib/types"

// ── Define your widgets here ──────────────────────────────────
const DEFAULT_WIDGETS: Widget[] = [
  {
    id:        "hub-health",
    type:      "hub-health",
    size:      "sm",
    title:     "Hub",
    order:     0,
    config:    {},
    connected: true,
  },
  // Add your agent widgets here:
  // {
  //   id:        "my-widget",
  //   type:      "my-widget",
  //   size:      "lg",
  //   title:     "My Widget",
  //   order:     1,
  //   config:    {},
  //   connected: false,
  // },
]

// ── Map widget types to components ────────────────────────────
function renderWidget(widget: Widget) {
  switch (widget.type) {
    case "hub-health":
      return <HubHealthWidget />
    // Add your widget cases here:
    // case "my-widget":
    //   return <MyWidget />
    default:
      return (
        <div className="h-full flex items-center
                        justify-center p-4 text-center">
          <p className="font-mono text-[10px] text-[#4a4744]">
            Unknown widget type: {widget.type}
          </p>
        </div>
      )
  }
}

export default function CanvasPage() {
  const router               = useRouter()
  const { session, loading } = useSession()

  useEffect(() => {
    if (!loading && !session) router.push("/")
  }, [session, loading, router])

  if (loading || !session) return null

  return (
    <div className="min-h-screen bg-[#080808]">

      {/* Ambient glow */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background: `radial-gradient(
            ellipse 600px 400px at 50% 30%,
            ${AGENT_IDENTITY.accentColor}08 0%,
            transparent 70%
          )`,
        }}
      />

      {/* Top bar */}
      <header className="
        fixed top-0 left-0 right-0 z-50
        h-[44px] bg-[#080808]/90 backdrop-blur
        border-b border-[#1a1a1a]
        px-6 flex items-center justify-between
      ">
        <div className="flex items-center gap-2">
          <span
            className="font-display italic text-base"
            style={{ color: AGENT_IDENTITY.accentColor }}
          >
            {AGENT_IDENTITY.name}
          </span>
          <span className="text-[#2a2a2a]">·</span>
          <span className="font-mono text-[11px] text-[#4a4744]">
            by 440hz
          </span>
        </div>

        <div className="flex items-center gap-4">
          <StatusDot online={true} label="hub" />
          <span className="font-mono text-[10px] text-[#4a4744]">
            {session.client_name}
          </span>
          <button
            onClick={() => { window.location.href = "/auth/logout" }}
            className="font-mono text-[10px] text-[#4a4744]
                       hover:text-[#8a8680] transition-colors"
          >
            Sign out
          </button>
        </div>
      </header>

      {/* Canvas area */}
      <main className="
        relative z-10
        pt-[44px] pb-[32px]
        px-6 py-6 max-w-[1200px] mx-auto
      ">
        <CanvasGrid
          widgets={DEFAULT_WIDGETS}
          renderWidget={renderWidget}
        />
      </main>

      {/* Bottom status bar */}
      <footer className="
        fixed bottom-0 left-0 right-0 z-50
        h-[32px] bg-[#080808]/90 backdrop-blur
        border-t border-[#1a1a1a]
        px-6 flex items-center justify-between
      ">
        <StatusDot online={true} label="440hz hub" />
        <span className="font-mono text-[10px] text-[#2a2a2a]">
          v{AGENT_IDENTITY.version}
        </span>
      </footer>

    </div>
  )
}
