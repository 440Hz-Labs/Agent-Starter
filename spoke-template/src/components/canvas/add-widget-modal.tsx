"use client"

// Phase 1: reads from AVAILABLE_WIDGETS_STUB
// Phase 2: fetches available widgets from hub based on tier
//          GET /api/widgets/available?client_id={id}

import { X, Lock }               from "lucide-react"
import { AVAILABLE_WIDGETS_STUB } from "@/lib/default-widgets"
import { AGENT_IDENTITY }         from "@/config/agent"
import type { AvailableWidget }   from "@/lib/types"

interface AddWidgetModalProps {
  onAdd:   (widget: AvailableWidget) => void
  onClose: () => void
  // Phase 1: always "starter". Phase 2: from session.
  clientTier?: "starter" | "growth" | "enterprise"
}

const TIER_ORDER = ["starter", "growth", "enterprise"]

function isTierAccessible(
  widgetTier: string,
  clientTier: string,
): boolean {
  return (
    TIER_ORDER.indexOf(widgetTier) <=
    TIER_ORDER.indexOf(clientTier)
  )
}

export function AddWidgetModal({
  onAdd,
  onClose,
  clientTier = "starter",
}: AddWidgetModalProps) {
  return (
    <div className="
      fixed inset-0 z-50
      flex items-center justify-center
      bg-[#080808]/80 backdrop-blur-sm
    ">
      <div className="
        bg-[#0f0f0f] border border-[#2a2a2a]
        w-full max-w-md mx-4
        overflow-hidden
      ">
        {/* Modal header */}
        <div className="
          flex items-center justify-between
          px-6 py-4 border-b border-[#1a1a1a]
        ">
          <span className="font-mono text-[11px] text-[#f0ede8]
                           uppercase tracking-widest">
            Add widget
          </span>
          <button
            onClick={onClose}
            className="text-[#4a4744] hover:text-[#8a8680]
                       transition-colors"
          >
            <X size={14} />
          </button>
        </div>

        {/* Widget list */}
        <div className="p-4 space-y-2 max-h-[400px] overflow-y-auto">
          {AVAILABLE_WIDGETS_STUB.map(widget => {
            const accessible = isTierAccessible(
              widget.tier,
              clientTier,
            )
            return (
              <button
                key={widget.type}
                onClick={() => accessible && onAdd(widget)}
                disabled={!accessible}
                className={`
                  w-full text-left p-4
                  border transition-colors duration-150
                  ${accessible
                    ? "border-[#2a2a2a] hover:border-[#3d3d3d] cursor-pointer"
                    : "border-[#1a1a1a] cursor-not-allowed opacity-50"
                  }
                `}
              >
                <div className="flex items-start
                                justify-between gap-2">
                  <div className="flex-1">
                    <p className="font-mono text-[11px]
                                  text-[#f0ede8] mb-1">
                      {widget.title}
                    </p>
                    <p className="font-mono text-[10px]
                                  text-[#4a4744] leading-relaxed">
                      {widget.description}
                    </p>
                  </div>
                  <div className="shrink-0 flex items-center gap-1">
                    {!accessible && (
                      <Lock size={10} className="text-[#4a4744]" />
                    )}
                    <span
                      className="font-mono text-[9px] uppercase
                                 tracking-wider px-1.5 py-0.5
                                 border"
                      style={{
                        color:       accessible
                          ? AGENT_IDENTITY.accentColor
                          : "#4a4744",
                        borderColor: accessible
                          ? `${AGENT_IDENTITY.accentColor}40`
                          : "#2a2a2a",
                      }}
                    >
                      {widget.tier}
                    </span>
                  </div>
                </div>
              </button>
            )
          })}
        </div>

        {/* Phase 2 note */}
        <div className="
          px-6 py-3 border-t border-[#1a1a1a]
          font-mono text-[9px] text-[#2a2a2a] text-center
        ">
          Phase 2 — available widgets fetched from hub by tier
        </div>
      </div>
    </div>
  )
}
