"use client"

// Canvas grid — react-grid-layout v2 based widget system.
//
// Phase 1: layout in localStorage, stub data in widgets
// Phase 2: layout + data from hub via A2A
// Phase 3: layout persisted to hub Neo4j

import { useState, useCallback, useEffect } from "react"
import {
  ResponsiveGridLayout,
  verticalCompactor,
  useContainerWidth,
}                                           from "react-grid-layout"
import type { Layout }                       from "react-grid-layout"
import { Plus, Edit2, Check }               from "lucide-react"
import { WIDGET_REGISTRY }                  from "@/components/canvas/widget-registry"
import { AddWidgetModal }                   from "@/components/canvas/add-widget-modal"
import { AGENT_IDENTITY }                   from "@/config/agent"
import {
  DEFAULT_WIDGETS,
  DEFAULT_LAYOUTS,
}                                           from "@/lib/default-widgets"
import type {
  Widget,
  AvailableWidget,
}                                           from "@/lib/types"
import "react-grid-layout/css/styles.css"

const STORAGE_KEY = "440hz_canvas_layout"

const BREAKPOINTS = { lg: 1200, md: 996, sm: 768, xs: 480 }
const COLS        = { lg: 12,   md: 8,   sm: 4,   xs: 2   }

// ── Persistence helpers ───────────────────────────────────────
// Phase 3: replace with hub A2A calls

function loadFromStorage(): {
  widgets: Widget[]
  layouts: Record<string, Layout>
} | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

function saveToStorage(
  widgets: Widget[],
  layouts: Record<string, Layout>,
): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      widgets,
      layouts,
      savedAt: new Date().toISOString(),
    }))
  } catch {
    // localStorage unavailable — silent fail
  }
}

// ── Main component ────────────────────────────────────────────

export function CanvasGrid() {
  const saved = loadFromStorage()
  const { width, containerRef } = useContainerWidth()

  const [widgets,   setWidgets]   = useState<Widget[]>(
    saved?.widgets ?? DEFAULT_WIDGETS
  )
  const [layouts,   setLayouts]   = useState<Record<string, Layout>>(
    (saved?.layouts ?? DEFAULT_LAYOUTS) as Record<string, Layout>
  )
  const [editMode,  setEditMode]  = useState(false)
  const [showModal, setShowModal] = useState(false)

  // Persist on every change
  useEffect(() => {
    saveToStorage(widgets, layouts)
  }, [widgets, layouts])

  // ── Layout change handler ─────────────────────────────────
  const handleLayoutChange = useCallback((
    _currentLayout: Layout,
    allLayouts:      Partial<Record<string, Layout>>,
  ) => {
    setLayouts(allLayouts as Record<string, Layout>)
  }, [])

  // ── Add widget ────────────────────────────────────────────
  const handleAddWidget = useCallback((
    available: AvailableWidget
  ) => {
    const id = `${available.type}-${Date.now()}`

    const newWidget: Widget = {
      id,
      type:      available.type,
      title:     available.title,
      connected: false,
      hubAction: available.hubAction,
      tier:      available.tier,
      config:    {},
    }

    const newLayouts: Record<string, Layout> = { ...layouts }
    for (const [bp, cols] of Object.entries(COLS)) {
      const existing = newLayouts[bp] ?? []
      const maxY = [...existing].reduce(
        (max, l) => Math.max(max, l.y + l.h),
        0
      )
      const w = Math.min(available.defaultSize.w, cols)
      newLayouts[bp] = [
        ...existing,
        {
          i:    id,
          x:    0,
          y:    maxY,
          w,
          h:    available.defaultSize.h,
          minW: 2,
          minH: 2,
        },
      ] as Layout
    }

    setWidgets(prev => [...prev, newWidget])
    setLayouts(newLayouts)
    setShowModal(false)
  }, [layouts])

  // ── Delete widget ─────────────────────────────────────────
  const handleDelete = useCallback((id: string) => {
    setWidgets(prev => prev.filter(w => w.id !== id))
    setLayouts(prev => {
      const next: Record<string, Layout> = { ...prev }
      for (const bp of Object.keys(next)) {
        next[bp] = [...(next[bp] ?? [])].filter(l => l.i !== id) as Layout
      }
      return next
    })
  }, [])

  // ── Empty state ───────────────────────────────────────────
  if (widgets.length === 0) {
    return (
      <div className="
        flex flex-col items-center justify-center
        min-h-[400px] gap-4 text-center
        border border-dashed border-[#2a2a2a]
        mx-4
      ">
        <p className="font-mono text-[11px] text-[#4a4744]">
          No widgets yet.
        </p>
        <button
          onClick={() => setShowModal(true)}
          className="
            inline-flex items-center gap-2
            px-4 py-2 font-mono text-[11px]
            border transition-colors duration-150
          "
          style={{
            borderColor: AGENT_IDENTITY.accentColor,
            color:       AGENT_IDENTITY.accentColor,
          }}
        >
          <Plus size={12} />
          Add widget
        </button>
        {showModal && (
          <AddWidgetModal
            onAdd={handleAddWidget}
            onClose={() => setShowModal(false)}
          />
        )}
      </div>
    )
  }

  return (
    <>
      {/* Edit mode banner */}
      {editMode && (
        <div className="
          mx-4 mb-3 px-4 py-2
          border border-[#d4a853]/30 bg-[#d4a853]/05
          flex items-center justify-between
        ">
          <span className="font-mono text-[10px] text-[#d4a853]
                           uppercase tracking-widest">
            Editing layout — drag to reorder, resize corners
          </span>
          <span className="font-mono text-[9px] text-[#4a4744]">
            Phase 3: layout saves to hub
          </span>
        </div>
      )}

      {/* Top controls */}
      <div className="
        flex items-center justify-end gap-2
        px-4 mb-3
      ">
        {editMode && (
          <button
            onClick={() => setShowModal(true)}
            className="
              inline-flex items-center gap-1.5
              px-3 py-1.5 font-mono text-[10px]
              border border-[#2a2a2a] text-[#4a4744]
              hover:border-[#3d3d3d] hover:text-[#8a8680]
              transition-colors
            "
          >
            <Plus size={10} />
            Add widget
          </button>
        )}

        <button
          onClick={() => setEditMode(prev => !prev)}
          className="
            inline-flex items-center gap-1.5
            px-3 py-1.5 font-mono text-[10px]
            border transition-colors duration-150
          "
          style={editMode ? {
            borderColor: AGENT_IDENTITY.accentColor,
            color:       AGENT_IDENTITY.accentColor,
          } : {
            borderColor: "#2a2a2a",
            color:       "#4a4744",
          }}
        >
          {editMode
            ? <><Check size={10} /> Done</>
            : <><Edit2 size={10} /> Edit layout</>
          }
        </button>
      </div>

      {/* Grid */}
      <div className="px-4" ref={containerRef}>
        <ResponsiveGridLayout
          width={width}
          layouts={layouts}
          breakpoints={BREAKPOINTS}
          cols={COLS}
          rowHeight={60}
          margin={[12, 12] as const}
          containerPadding={[0, 0] as const}
          compactor={verticalCompactor}
          dragConfig={{
            enabled:   editMode,
            handle:    ".widget-drag-handle",
            threshold: 8,
          }}
          resizeConfig={{ enabled: editMode }}
          onLayoutChange={handleLayoutChange}
          autoSize
        >
          {widgets.map(widget => {
            const Component = WIDGET_REGISTRY[widget.type]
            return (
              <div key={widget.id}>
                <WidgetShell
                  widget={widget}
                  editMode={editMode}
                  onDelete={() => handleDelete(widget.id)}
                >
                  {Component
                    ? <Component config={widget.config} />
                    : <UnknownWidget type={widget.type} />
                  }
                </WidgetShell>
              </div>
            )
          })}
        </ResponsiveGridLayout>
      </div>

      {/* Add widget modal */}
      {showModal && (
        <AddWidgetModal
          onAdd={handleAddWidget}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  )
}

// ── Widget shell ──────────────────────────────────────────────

interface WidgetShellProps {
  widget:   Widget
  editMode: boolean
  onDelete: () => void
  children: React.ReactNode
}

function WidgetShell({
  widget,
  editMode,
  onDelete,
  children,
}: WidgetShellProps) {
  return (
    <div className="
      h-full flex flex-col
      bg-[#0f0f0f] border border-[#2a2a2a]
      overflow-hidden
    ">
      {/* Drag handle bar — always visible as header */}
      <div
        className={`
          widget-drag-handle
          flex items-center justify-between
          px-3 py-2 border-b border-[#1a1a1a]
          shrink-0 select-none
          ${editMode ? "cursor-grab active:cursor-grabbing" : "cursor-default"}
        `}
      >
        <div className="flex items-center gap-2">
          <span className={`
            inline-block w-1.5 h-1.5 rounded-full
            ${widget.connected ? "bg-[#4ade80]" : "bg-[#2a2a2a]"}
          `} />
          <span className="font-mono text-[10px] text-[#f0ede8]">
            {widget.title}
          </span>
        </div>

        {editMode && (
          <button
            onClick={(e) => {
              e.stopPropagation()
              onDelete()
            }}
            className="
              font-mono text-[9px] text-[#4a4744]
              hover:text-[#f87171] transition-colors
              px-1.5 py-0.5 border border-transparent
              hover:border-[#f87171]/30
            "
          >
            remove
          </button>
        )}
      </div>

      {/* Widget content */}
      <div className="flex-1 overflow-hidden min-h-0">
        {children}
      </div>
    </div>
  )
}

// ── Unknown widget fallback ───────────────────────────────────

function UnknownWidget({ type }: { type: string }) {
  return (
    <div className="h-full flex items-center justify-center p-4">
      <p className="font-mono text-[10px] text-[#4a4744] text-center">
        Unknown widget type:<br />
        <span className="text-[#f87171]">{type}</span>
      </p>
    </div>
  )
}
