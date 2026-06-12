import type { ComponentType } from 'react'
import { cn } from '@/lib/utils'

type IconProps = { className?: string; size?: number }

function IconBase({ className, size = 24, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('shrink-0', className)}
      aria-hidden
    >
      {children}
    </svg>
  )
}

export function IconDataStructures({ className, size }: IconProps) {
  return (
    <IconBase className={className} size={size}>
      <rect x="3" y="5" width="18" height="3" rx="1" fill="url(#ds-grad)" opacity="0.9" />
      <rect x="3" y="10.5" width="18" height="3" rx="1" fill="url(#ds-grad)" opacity="0.7" />
      <rect x="3" y="16" width="18" height="3" rx="1" fill="url(#ds-grad)" opacity="0.5" />
      <defs>
        <linearGradient id="ds-grad" x1="3" y1="5" x2="21" y2="19">
          <stop stopColor="#A78BFA" />
          <stop offset="1" stopColor="#7C3AED" />
        </linearGradient>
      </defs>
    </IconBase>
  )
}

export function IconAlgorithms({ className, size }: IconProps) {
  return (
    <IconBase className={className} size={size}>
      <path
        d="M4 18V6l8 6-8 6z"
        stroke="#EC4899"
        strokeWidth="1.5"
        strokeLinejoin="round"
        fill="rgba(236,72,153,0.15)"
      />
      <path d="M14 6h6v3h-6V6zm0 5h6v3h-6v-3zm0 5h6v3h-6v-3z" fill="url(#alg-grad)" />
      <defs>
        <linearGradient id="alg-grad" x1="14" y1="6" x2="20" y2="17">
          <stop stopColor="#C084FC" />
          <stop offset="1" stopColor="#7C3AED" />
        </linearGradient>
      </defs>
    </IconBase>
  )
}

export function IconGames({ className, size }: IconProps) {
  return (
    <IconBase className={className} size={size}>
      <rect x="4" y="8" width="16" height="10" rx="3" stroke="#DB2777" strokeWidth="1.5" fill="rgba(219,39,119,0.1)" />
      <circle cx="9" cy="13" r="1.5" fill="#EC4899" />
      <circle cx="15" cy="13" r="1.5" fill="#A78BFA" />
      <path d="M12 5v3M8 5h8" stroke="#C084FC" strokeWidth="1.5" strokeLinecap="round" />
    </IconBase>
  )
}

export function IconStreak({ className, size }: IconProps) {
  return (
    <IconBase className={className} size={size}>
      <path
        d="M12 2c1 4 4 5 4 9a4 4 0 1 1-8 0c0-4 3-5 4-9z"
        fill="url(#streak-grad)"
      />
      <defs>
        <linearGradient id="streak-grad" x1="8" y1="2" x2="16" y2="15">
          <stop stopColor="#F59E0B" />
          <stop offset="1" stopColor="#EC4899" />
        </linearGradient>
      </defs>
    </IconBase>
  )
}

export function IconXP({ className, size }: IconProps) {
  return (
    <IconBase className={className} size={size}>
      <polygon points="12,2 15,9 22,9 16.5,13.5 18,21 12,17 6,21 7.5,13.5 2,9 9,9" fill="url(#xp-grad)" />
      <defs>
        <linearGradient id="xp-grad" x1="2" y1="2" x2="22" y2="21">
          <stop stopColor="#A78BFA" />
          <stop offset="1" stopColor="#7C3AED" />
        </linearGradient>
      </defs>
    </IconBase>
  )
}

export function IconPlanet({ className, size }: IconProps) {
  return (
    <IconBase className={className} size={size}>
      <circle cx="12" cy="12" r="7" fill="url(#planet-grad)" />
      <ellipse cx="12" cy="14" rx="9" ry="2" stroke="#EC4899" strokeWidth="1" opacity="0.5" fill="none" />
      <defs>
        <radialGradient id="planet-grad">
          <stop stopColor="#C084FC" />
          <stop offset="1" stopColor="#6D28D9" />
        </radialGradient>
      </defs>
    </IconBase>
  )
}

export function IconLock({ className, size }: IconProps) {
  return (
    <IconBase className={className} size={size}>
      <rect x="6" y="10" width="12" height="10" rx="2" stroke="#8B879B" strokeWidth="1.5" fill="rgba(139,135,155,0.1)" />
      <path d="M8 10V8a4 4 0 0 1 8 0v2" stroke="#8B879B" strokeWidth="1.5" strokeLinecap="round" />
    </IconBase>
  )
}

export function IconPuzzle({ className, size }: IconProps) {
  return (
    <IconBase className={className} size={size}>
      <path
        d="M8 4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2h2a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2H6a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h2V4z"
        fill="url(#puzzle-grad)"
        opacity="0.9"
      />
      <defs>
        <linearGradient id="puzzle-grad" x1="4" y1="2" x2="20" y2="20">
          <stop stopColor="#A78BFA" />
          <stop offset="1" stopColor="#7C3AED" />
        </linearGradient>
      </defs>
    </IconBase>
  )
}

export function IconRace({ className, size }: IconProps) {
  return (
    <IconBase className={className} size={size}>
      <path d="M4 18h16" stroke="#8B879B" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M6 14l3-8 3 5 3-7 3 10" stroke="#EC4899" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="18" cy="14" r="2" fill="#7C3AED" />
    </IconBase>
  )
}

export function IconTree({ className, size }: IconProps) {
  return (
    <IconBase className={className} size={size}>
      <circle cx="12" cy="6" r="3" fill="#7C3AED" />
      <circle cx="7" cy="13" r="2.5" fill="#A78BFA" />
      <circle cx="17" cy="13" r="2.5" fill="#A78BFA" />
      <path d="M12 9v4M12 13l-5 4M12 13l5 4" stroke="#C084FC" strokeWidth="1.5" />
    </IconBase>
  )
}

export function IconGraph({ className, size }: IconProps) {
  return (
    <IconBase className={className} size={size}>
      <circle cx="6" cy="12" r="2.5" fill="#7C3AED" />
      <circle cx="18" cy="6" r="2.5" fill="#EC4899" />
      <circle cx="18" cy="18" r="2.5" fill="#A78BFA" />
      <path d="M8 11l8-4M8 13l8 4M16 8v8" stroke="#C084FC" strokeWidth="1.2" opacity="0.8" />
    </IconBase>
  )
}

export function IconStack({ className, size }: IconProps) {
  return (
    <IconBase className={className} size={size}>
      <rect x="7" y="4" width="10" height="3" rx="1" fill="#7C3AED" />
      <rect x="7" y="9" width="10" height="3" rx="1" fill="#A78BFA" opacity="0.8" />
      <rect x="7" y="14" width="10" height="3" rx="1" fill="#C084FC" opacity="0.6" />
    </IconBase>
  )
}

export const GAME_ICONS: Record<string, ComponentType<IconProps>> = {
  'array-puzzle': IconPuzzle,
  'sorting-race': IconRace,
  'tree-builder': IconTree,
  'graph-explorer': IconGraph,
  'stack-challenge': IconStack,
}

export const MODULE_ICONS: Record<string, ComponentType<IconProps>> = {
  'data-structures': IconDataStructures,
  algorithms: IconAlgorithms,
  games: IconGames,
}
