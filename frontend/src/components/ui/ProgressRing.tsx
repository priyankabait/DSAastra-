import { cn } from '@/lib/utils'

interface ProgressRingProps {
  current: number
  total: number
  size?: number
  className?: string
}

export function ProgressRing({ current, total, size = 48, className }: ProgressRingProps) {
  const pct = total > 0 ? (current / total) * 100 : 0
  const r = (size - 6) / 2
  const circ = 2 * Math.PI * r
  const offset = circ - (pct / 100) * circ

  return (
    <div className={cn('relative inline-flex', className)} style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="#221D30"
          strokeWidth={4}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="#7C3AED"
          strokeWidth={4}
          strokeDasharray={circ}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-500"
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-xs font-medium text-[#B9B5C9]">
        {current}/{total}
      </span>
    </div>
  )
}
