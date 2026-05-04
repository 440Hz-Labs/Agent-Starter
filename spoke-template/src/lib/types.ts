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

export interface Widget {
  id:        WidgetId
  type:      string
  size:      WidgetSize
  title:     string
  order:     number
  config:    Record<string, unknown>
  connected: boolean
}

// ════════════════════════════════════════════════════════════════
// AGENT-SPECIFIC — add your types below this line
// ════════════════════════════════════════════════════════════════

// Example:
// export interface MyAgentSession { ... }
