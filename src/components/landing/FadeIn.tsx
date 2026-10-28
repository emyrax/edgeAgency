import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

type FadeInProps = {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}

export default function FadeIn({ children, className, delay = 0, y = 18 }: FadeInProps) {
  const reduce = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}
