import type { Variants } from 'framer-motion'

export const pageTransition: Variants = {
  initial: { opacity: 0, scale: 0.98, filter: 'blur(8px)' },
  animate: {
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
    transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] },
  },
  exit: {
    opacity: 0,
    scale: 0.98,
    filter: 'blur(4px)',
    transition: { duration: 0.3 },
  },
}

export const fadeUp: Variants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export const staggerContainer: Variants = {
  animate: { transition: { staggerChildren: 0.08 } },
}

export const cardHover = {
  scale: 1.02,
  transition: { duration: 0.2 },
}
