/**
 * ═══════════════════════════════════════════════════════════════
 * EXAMPLE WIDGET — Hub Health Monitor
 * ═══════════════════════════════════════════════════════════════
 *
 * This widget demonstrates the standard widget pattern:
 *   - Fetching data from the hub
 *   - Handling loading / error / connected states
 *   - Using the 440hz design tokens
 *
 * HOW TO USE THIS AS A REFERENCE:
 *   1. Copy this file, remove the _EXAMPLE_ prefix
 *   2. Replace the hub health fetch with your own data
 *   3. Update the UI to show your agent's data
 *   4. Add to DEFAULT_WIDGETS in your canvas/page.tsx
 *
 * DELETE THIS FILE when you have your own widgets.
 * ═══════════════════════════════════════════════════════════════
 */

"use client"

import { useState, useEffect, useCallback } from "react"
import { RefreshCw, Wifi, WifiOff }          from "lucide-react"
import type { HubHealth }                    from "@/lib/types"

export function HubHealthWidget() {
  const [health,      setHealth]      = useState<HubHealth | null>(null)
  const [loading,     setLoading]     = useState(true)
  const [lastChecked, setLastChecked] = useState<string | null>(null)

  const checkHealth = useCallback(async () => {
    setLoading(true)
    try {
      const res  = await fetch("/api/hub/health", { cache: "no-store" })
      const data = await res.json() as HubHealth
      setHealth(data)
      setLastChecked(new Date().toLocaleTimeString("en-GB", {
        hour:   "2-digit",
        minute: "2-digit",
        second: "2-digit",
      }))
    } catch {
      setHealth(null)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    checkHealth()
    const interval = setInterval(checkHealth, 30_000)
    return () => clearInterval(interval)
  }, [checkHealth])

  const online = health?.ok === true

  return (
    <div className="h-full flex flex-col items-center
                    justify-center gap-4 p-6 text-center">

      {/* Connection icon */}
      <div className={`
        w-12 h-12 rounded-full
        flex items-center justify-center
        border
        ${online
          ? "border-[#4ade80]/30 bg-[#4ade80]/10"
          : "border-[#f87171]/30 bg-[#f87171]/10"
        }
      `}>
        {loading ? (
          <RefreshCw
            size={20}
            className="text-[#4a4744] animate-spin"
          />
        ) : online ? (
          <Wifi size={20} className="text-[#4ade80]" />
        ) : (
          <WifiOff size={20} className="text-[#f87171]" />
        )}
      </div>

      {/* Status */}
      <div>
        <p className={`
          font-mono text-[11px] mb-1
          ${online ? "text-[#4ade80]" : "text-[#f87171]"}
        `}>
          {loading ? "Checking..." : online ? "Hub online" : "Hub offline"}
        </p>

        {health && (
          <p className="font-mono text-[10px] text-[#4a4744]">
            v{health.version} · {health.environment}
          </p>
        )}
      </div>

      {/* Last checked */}
      {lastChecked && (
        <p className="font-mono text-[10px] text-[#2a2a2a]">
          Last checked {lastChecked}
        </p>
      )}

      {/* Manual refresh */}
      <button
        onClick={checkHealth}
        disabled={loading}
        className="
          font-mono text-[10px] text-[#4a4744]
          hover:text-[#8a8680] transition-colors
          disabled:opacity-50
        "
      >
        Refresh →
      </button>
    </div>
  )
}
