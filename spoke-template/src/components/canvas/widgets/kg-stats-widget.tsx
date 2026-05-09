"use client"

// Phase 1 placeholder.
// Phase 2: replace with real Neo4j stats via A2A action "get_kg_stats".

import { GitBranch } from "lucide-react"

interface KgStatsWidgetProps {
  config: Record<string, unknown>
}

export function KgStatsWidget({ config: _ }: KgStatsWidgetProps) {
  const stats = [
    { label: "Nodes",         value: "—" },
    { label: "Relationships", value: "—" },
    { label: "Keywords",      value: "—" },
    { label: "Sessions",      value: "—" },
  ]

  return (
    <div className="h-full flex flex-col p-4">
      <div className="flex items-center gap-2 mb-4">
        <GitBranch size={14} className="text-[#4a4744]" />
        <span className="font-mono text-[10px] text-[#4a4744]
                         uppercase tracking-widest">
          Knowledge Graph
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 flex-1">
        {stats.map(stat => (
          <div
            key={stat.label}
            className="
              flex flex-col items-center justify-center
              border border-[#1a1a1a] p-3
            "
          >
            <span className="font-display italic text-2xl
                             text-[#2a2a2a] leading-none mb-1">
              {stat.value}
            </span>
            <span className="font-mono text-[9px] text-[#4a4744]
                             uppercase tracking-wider">
              {stat.label}
            </span>
          </div>
        ))}
      </div>

      <div className="
        mt-3 px-3 py-1 text-center
        border border-dashed border-[#2a2a2a]
        font-mono text-[9px] text-[#2a2a2a]
        tracking-widest uppercase
      ">
        kg-stats · get_kg_stats
      </div>
    </div>
  )
}
