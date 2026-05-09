/**
 * Base types shared across all 440hz spoke agents.
 *
 * Add your agent-specific types below the shared section.
 * Do not modify the shared section — it must stay compatible
 * with all other spokes and the hub.
 */

// ════════════════════════════════════════════════════════════════
// SHARED — do not modify
// ════════════════════════════════════════════════════════════════

// ─── Auth / Session ──────────────────────────────────────────
export interface Session {
  client_id:   string
  client_name: string
  email:       string
  tier:        "starter" | "growth" | "enterprise"
  role:        "client" | "admin"
}

// ─── A2A Protocol ─────────────────────────────────────────────
export interface A2ATask {
  id:         string
  from:       string
  to:         string
  action:     string
  payload:    Record<string, unknown>
  clientId:   string
  sessionId:  string
  timestamp:  string
  version:    string
}

export interface A2AResponse {
  ok:        boolean
  data?:     unknown
  error?:    string
  timestamp: string
}

// ─── Hub responses ────────────────────────────────────────────
export interface HubResponse<T = unknown> {
  ok:         boolean
  data?:      T
  error?:     string
  timestamp:  string
}

// ─── Hub health ───────────────────────────────────────────────
export interface HubHealth {
  ok:          boolean
  version:     string
  environment: string
  timestamp:   string
}

// ─── Widget types ─────────────────────────────────────────────

export type WidgetId   = string
export type WidgetSize = "sm" | "md" | "lg" | "xl"

// Widget type strings — extend this list as you add widgets
// Each type maps to a component in WIDGET_REGISTRY
export type WidgetType =
  | "hub-health"    // hub connection status
  | "kg-stats"      // knowledge graph statistics
  | "ai-chat"       // AI conversation via hub
  | string          // extensible for agent-specific widgets

// Grid layout position — matches react-grid-layout spec
export interface WidgetLayout {
  i:    string   // widget id
  x:    number   // column start (0-11)
  y:    number   // row start
  w:    number   // width in columns
  h:    number   // height in rows
  minW?: number
  minH?: number
  maxW?: number
  maxH?: number
}

// Widget descriptor — position + identity + Phase 2 hooks
export interface Widget {
  id:         WidgetId
  type:       WidgetType
  title:      string
  connected:  boolean

  // Phase 2 hook — which A2A action this widget calls for data
  // Inert in Phase 1. Do not remove.
  hubAction:  string

  // Phase 2 hook — minimum tier to unlock this widget
  // Inert in Phase 1. Do not remove.
  tier:       "starter" | "growth" | "enterprise"

  // Widget-specific configuration
  // Passed as props to the widget component
  config:     Record<string, unknown>
}

// Full canvas state — layout + widgets together
export interface CanvasState {
  widgets:  Widget[]
  layouts:  Record<string, WidgetLayout[]>
  editMode: boolean
}

// Available widget from hub (Phase 2 — stubbed in Phase 1)
export interface AvailableWidget {
  type:        WidgetType
  title:       string
  description: string
  hubAction:   string
  tier:        "starter" | "growth" | "enterprise"
  defaultSize: { w: number; h: number }
}

// ════════════════════════════════════════════════════════════════
// AGENT-SPECIFIC — add your types below this line
// ════════════════════════════════════════════════════════════════

// Example:
// export interface MyAgentSession { ... }
