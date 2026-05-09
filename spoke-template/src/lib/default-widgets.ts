import type { Widget, WidgetLayout, AvailableWidget } from "@/lib/types"

export const DEFAULT_WIDGETS: Widget[] = [
  {
    id:        "hub-health-1",
    type:      "hub-health",
    title:     "Hub",
    connected: true,
    hubAction: "get_hub_health",
    tier:      "starter",
    config:    {},
  },
  {
    id:        "kg-stats-1",
    type:      "kg-stats",
    title:     "Knowledge Graph",
    connected: false,
    hubAction: "get_kg_stats",
    tier:      "starter",
    config:    {},
  },
  {
    id:        "ai-chat-1",
    type:      "ai-chat",
    title:     "AI",
    connected: false,
    hubAction: "ai_chat",
    tier:      "growth",
    config:    {},
  },
]

// Default layouts per breakpoint
// lg: 12 cols, md: 8 cols, sm: 4 cols, xs: 2 cols
export const DEFAULT_LAYOUTS: Record<string, WidgetLayout[]> = {
  lg: [
    { i: "hub-health-1", x: 0,  y: 0, w: 3, h: 4, minW: 2, minH: 2 },
    { i: "kg-stats-1",   x: 3,  y: 0, w: 4, h: 4, minW: 2, minH: 2 },
    { i: "ai-chat-1",    x: 7,  y: 0, w: 5, h: 8, minW: 2, minH: 2 },
  ],
  md: [
    { i: "hub-health-1", x: 0, y: 0, w: 2, h: 4, minW: 2, minH: 2 },
    { i: "kg-stats-1",   x: 2, y: 0, w: 3, h: 4, minW: 2, minH: 2 },
    { i: "ai-chat-1",    x: 5, y: 0, w: 3, h: 8, minW: 2, minH: 2 },
  ],
  sm: [
    { i: "hub-health-1", x: 0, y: 0, w: 2, h: 4, minW: 2, minH: 2 },
    { i: "kg-stats-1",   x: 2, y: 0, w: 2, h: 4, minW: 2, minH: 2 },
    { i: "ai-chat-1",    x: 0, y: 4, w: 4, h: 8, minW: 2, minH: 2 },
  ],
  xs: [
    { i: "hub-health-1", x: 0, y: 0, w: 2, h: 4, minW: 2, minH: 2 },
    { i: "kg-stats-1",   x: 0, y: 4, w: 2, h: 4, minW: 2, minH: 2 },
    { i: "ai-chat-1",    x: 0, y: 8, w: 2, h: 8, minW: 2, minH: 2 },
  ],
}

// Available widgets stub — Phase 1 version
// In Phase 2 this is fetched from the hub based on client tier
export const AVAILABLE_WIDGETS_STUB: AvailableWidget[] = [
  {
    type:        "hub-health",
    title:       "Hub Status",
    description: "Live connection status to the 440hz NeMo hub.",
    hubAction:   "get_hub_health",
    tier:        "starter",
    defaultSize: { w: 3, h: 4 },
  },
  {
    type:        "kg-stats",
    title:       "Knowledge Graph",
    description: "Statistics from your personal Neo4j graph.",
    hubAction:   "get_kg_stats",
    tier:        "starter",
    defaultSize: { w: 4, h: 4 },
  },
  {
    type:        "ai-chat",
    title:       "AI",
    description: "Chat with Claude via the 440hz hub. Every conversation lands in your graph.",
    hubAction:   "ai_chat",
    tier:        "growth",
    defaultSize: { w: 5, h: 8 },
  },
]
