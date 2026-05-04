/**
 * Connection status indicator.
 * Used in canvas top bar and bottom bar.
 */

interface StatusDotProps {
  online:   boolean
  pending?: boolean
  label?:   string
}

export function StatusDot({ online, pending, label }: StatusDotProps) {
  return (
    <div className="flex items-center gap-1.5">
      <span
        className={`signal-dot ${
          pending ? "pending" : online ? "" : "offline"
        }`}
      />
      {label && (
        <span className="font-mono text-[10px] text-[#4a4744]">
          {label}
        </span>
      )}
    </div>
  )
}
