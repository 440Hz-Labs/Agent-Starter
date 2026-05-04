"use client"

import { useState, useCallback }  from "react"
import {
  DndContext, closestCenter,
  KeyboardSensor, PointerSensor,
  useSensor, useSensors,
  type DragEndEvent,
}                                  from "@dnd-kit/core"
import {
  SortableContext, arrayMove,
  sortableKeyboardCoordinates,
  rectSortingStrategy,
}                                  from "@dnd-kit/sortable"
import { WidgetWrapper }           from "@/components/canvas/widget-wrapper"
import type { Widget }             from "@/lib/types"

interface CanvasGridProps {
  widgets:      Widget[]
  renderWidget: (widget: Widget) => React.ReactNode
  onReorder?:   (widgets: Widget[]) => void
}

export function CanvasGrid({
  widgets,
  renderWidget,
  onReorder,
}: CanvasGridProps) {
  const [items, setItems] = useState<Widget[]>(widgets)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const handleDragEnd = useCallback((event: DragEndEvent) => {
    const { active, over } = event
    if (!over || active.id === over.id) return

    setItems(prev => {
      const oldIndex = prev.findIndex(w => w.id === active.id)
      const newIndex = prev.findIndex(w => w.id === over.id)
      const reordered = arrayMove(prev, oldIndex, newIndex)
        .map((w, i) => ({ ...w, order: i }))
      onReorder?.(reordered)
      return reordered
    })
  }, [onReorder])

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={items.map(w => w.id)}
        strategy={rectSortingStrategy}
      >
        <div
          className="grid grid-cols-3 gap-3 auto-rows-auto"
          style={{ gridAutoFlow: "dense" }}
        >
          {items.map(widget => (
            <WidgetWrapper key={widget.id} widget={widget}>
              {renderWidget(widget)}
            </WidgetWrapper>
          ))}
        </div>
      </SortableContext>
    </DndContext>
  )
}
