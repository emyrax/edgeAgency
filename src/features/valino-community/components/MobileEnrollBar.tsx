import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { COURSE, type TierId } from '../data/courseData'

type Props = {
  onEnroll: (tier?: TierId) => void
}

export function MobileEnrollBar({ onEnroll }: Props) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="v-mobile-bar"
          initial={{ y: 90 }}
          animate={{ y: 0 }}
          exit={{ y: 90 }}
          transition={{ duration: 0.24, ease: 'easeOut' }}
        >
          <div className="v-mobile-bar-copy">
            <span className="v-mobile-bar-kicker">Early bird</span>
            <span className="v-mobile-bar-price">
              {COURSE.tiers.find((tier) => tier.id === 'early-bird')?.priceNgnLabel ?? 'Limited slots'}
            </span>
          </div>
          <button type="button" className="v-button v-button-primary" onClick={() => onEnroll('early-bird')}>
            Enroll
            <ArrowUpRight size={15} />
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
