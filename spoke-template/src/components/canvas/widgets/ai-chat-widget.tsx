"use client"

// Phase 1 placeholder.
// Phase 2: replace with full streaming chat via A2A action "ai_chat"
//          → hub → Anthropic. Every message embedded into Neo4j.

import { Sparkles, Send }  from "lucide-react"
import { AGENT_IDENTITY }  from "@/config/agent"

interface AiChatWidgetProps {
  config: Record<string, unknown>
}

export function AiChatWidget({ config: _ }: AiChatWidgetProps) {
  return (
    <div className="h-full flex flex-col">

      {/* Header */}
      <div className="
        flex items-center justify-between
        px-4 py-2 border-b border-[#1a1a1a]
        bg-[#0f0f0f] shrink-0
      ">
        <div className="flex items-center gap-1.5">
          <Sparkles size={10} style={{ color: AGENT_IDENTITY.accentColor }} />
          <span className="font-mono text-[10px] text-[#4a4744]">
            Claude · via 440hz hub
          </span>
        </div>
        <span className="font-mono text-[9px] text-[#2a2a2a]">
          Phase 2
        </span>
      </div>

      {/* Message area placeholder */}
      <div className="flex-1 flex flex-col items-center
                      justify-center gap-3 p-6 text-center">
        <Sparkles size={24} className="text-[#2a2a2a]" />
        <div>
          <p className="font-mono text-[11px] text-[#4a4744] mb-1">
            Your AI. Your graph.
          </p>
          <p className="font-mono text-[10px] text-[#2a2a2a]
                        leading-relaxed max-w-[200px]">
            Chat with Claude through the hub.
            Every conversation lands in your
            knowledge graph.
          </p>
        </div>
        <div className="
          mt-2 px-3 py-1
          border border-dashed border-[#2a2a2a]
          font-mono text-[9px] text-[#2a2a2a]
          tracking-widest uppercase
        ">
          ai-chat · ai_chat
        </div>
      </div>

      {/* Input bar placeholder */}
      <div className="
        shrink-0 border-t border-[#1a1a1a]
        px-3 py-3 flex items-center gap-2
      ">
        <div className="
          flex-1 bg-[#1a1a1a] border border-[#2a2a2a]
          px-3 py-2 font-mono text-[11px] text-[#2a2a2a]
          cursor-not-allowed
        ">
          Available in Phase 2...
        </div>
        <button
          disabled
          className="
            w-8 h-8 flex items-center justify-center
            bg-[#1a1a1a] text-[#2a2a2a] cursor-not-allowed
          "
        >
          <Send size={12} />
        </button>
      </div>
    </div>
  )
}
