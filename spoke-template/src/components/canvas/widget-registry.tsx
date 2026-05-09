// Central widget registry — maps type strings → React components.
//
// The hub (Phase 2) owns the list of AVAILABLE widgets by tier.
// The spoke owns this REGISTRY which maps types to components.
//
// To add a new widget type:
//   1. Create the component in widgets/
//   2. Add it to WIDGET_REGISTRY below
//   3. Add it to AVAILABLE_WIDGETS_STUB in default-widgets.ts
//   4. In Phase 2: add the hub handler in hub registry

import { HubHealthWidget } from "@/components/canvas/widgets/hub-health-widget"
import { KgStatsWidget }   from "@/components/canvas/widgets/kg-stats-widget"
import { AiChatWidget }    from "@/components/canvas/widgets/ai-chat-widget"
import type { WidgetType } from "@/lib/types"

interface WidgetComponentProps {
  config: Record<string, unknown>
}

type WidgetComponent = React.ComponentType<WidgetComponentProps>

export const WIDGET_REGISTRY: Record<string, WidgetComponent> = {
  "hub-health": HubHealthWidget,
  "kg-stats":   KgStatsWidget,
  "ai-chat":    AiChatWidget,
  // Add your agent-specific widgets here:
  // "my-widget": MyWidget,
}

export function getWidgetComponent(
  type: WidgetType
): WidgetComponent | null {
  return WIDGET_REGISTRY[type] ?? null
}

export function isRegisteredWidget(type: string): boolean {
  return type in WIDGET_REGISTRY
}
