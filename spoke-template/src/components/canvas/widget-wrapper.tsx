"use client"

import { useSortable } from "@dnd-kit/sortable"
import { CSS }         from "@dnd-kit/utilities"
import { GripVertical } from "lucide-react"
import type { Widget }  from "@/lib/types"

const SIZE_CLASSES: Record<Widget["size"], string> = {
  sm: "col-span-1 row-span-1",
  md: "col-span-1 row-span-2",
  lg: "col-span-2 row-span-1",
  xl: "col-span-2 row-span-2",
}

const SIZE_MIN_HEIGHT: Record<Widget["size"], string> = {
  sm: "min-h-[200px]",
  md: "min-h-[420px]",
  lg: "min-h-[200px]",
  xl: "min-h-[420px]",
}

interface WidgetWrapperProps {
  widget:   Widget
  children: React.ReactNode
}

export function WidgetWrapper({ widget, children }: WidgetWrapperProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: widget.id })

  return (
    <div
      ref={setNodeRef}
      style={{
        transform:  CSS.Transform.toString(transform),
        transition,
        opacity:    isDragging ? 0.4 : 1,
        zIndex:     isDragging ? 10  : 1,
      }}
      className={`
        ${SIZE_CLASSES[widget.size]}
        ${SIZE_MIN_HEIGHT[widget.size]}
        bg-[#0f0f0f] border border-[#2a2a2a]
        flex flex-col overflow-hidden
        transition-shadow duration-200
        ${isDragging ? "shadow-lg" : ""}
      `}
    >
      {/* Widget header */}
      <div className="
        flex items-center justify-between
        px-4 py-3 border-b border-[#1a1a1a]
        bg-[#0f0f0f] shrink-0
      ">
        <div className="flex items-center gap-2">
          <span className={`
            inline-block w-1.5 h-1.5 rounded-full
            ${widget.connected ? "bg-[#4ade80]" : "bg-[#2a2a2a]"}
          `} />
          <span className="font-mono text-[11px] text-[#f0ede8]">
            {widget.title}
          </span>
        </div>
        <button
          {...attributes}
          {...listeners}
          className="
            p-1 text-[#2a2a2a] hover:text-[#4a4744]
            cursor-grab active:cursor-grabbing
            transition-colors touch-none
          "
        >
          <GripVertical size={13} />
        </button>
      </div>

      {/* Widget content */}
      <div className="flex-1 overflow-hidden">
        {children}
      </div>
    </div>
  )
}
