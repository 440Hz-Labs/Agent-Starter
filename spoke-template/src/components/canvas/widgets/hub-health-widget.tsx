"use client"

// Phase 1 placeholder.
// Phase 2: replace content with real hub health data via A2A.
// DO NOT change the component signature or file name.

import { Wifi }            from "lucide-react"
import { AGENT_IDENTITY }  from "@/config/agent"

interface HubHealthWidgetProps {
  config: Record<string, unknown>
}

export function HubHealthWidget({ config: _ }: HubHealthWidgetProps) {
  return (
    <div className="h-full flex flex-col items-center
                    justify-center gap-3 p-4 text-center">
      <div
        className="w-10 h-10 rounded-full flex items-center
                   justify-center border"
        style={{
          borderColor: `${AGENT_IDENTITY.accentColor}30`,
          background:  `${AGENT_IDENTITY.accentColor}08`,
        }}
      >
        <Wifi size={18} style={{ color: AGENT_IDENTITY.accentColor }} />
      </div>
      <div>
        <p className="font-mono text-[11px] text-[#f0ede8] mb-1">
          Hub Status
        </p>
        <p className="font-mono text-[10px] text-[#4a4744]">
          Phase 2 — live data coming
        </p>
      </div>
      <div className="
        mt-2 px-3 py-1
        border border-dashed border-[#2a2a2a]
        font-mono text-[9px] text-[#2a2a2a]
        tracking-widest uppercase
      ">
        hub-health · get_hub_health
      </div>
    </div>
  )
}
