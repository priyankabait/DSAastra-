import { forwardRef, type HTMLAttributes } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  glow?: boolean
  hover?: boolean
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, glow, hover = false, children, ...props }, ref) => {
    if (hover) {
      return (
        <motion.div
          ref={ref}
          whileHover={{ scale: 1.02, y: -2 }}
          transition={{ duration: 0.2 }}
          className={cn('glass rounded-2xl p-6', glow && 'glow-purple', className)}
        >
          {children}
        </motion.div>
      )
    }

    return (
      <div ref={ref} className={cn('glass rounded-2xl p-6', glow && 'glow-purple', className)} {...props}>
        {children}
      </div>
    )
  }
)
Card.displayName = 'Card'
