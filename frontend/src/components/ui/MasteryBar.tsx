import { cn } from '@/lib/utils'

interface MasteryBarProps {
  value: number
  className?: string
  showLabel?: boolean
}

export function MasteryBar({ value, className, showLabel = true }: MasteryBarProps) {
  return (
    <div className={cn('w-full', className)}>
      {showLabel && (
        <div className="flex justify-between text-xs text-[#8B879B] mb-1">
          <span>Mastery</span>
          <span>{Math.round(value)}%</span>
        </div>
      )}
      <div className="h-1.5 rounded-full bg-[#221D30] overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#7C3AED] to-[#EC4899] transition-all duration-700"
          style={{ width: `${Math.min(100, value)}%` }}
        />
      </div>
    </div>
  )
}
