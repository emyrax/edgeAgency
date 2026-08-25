import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const cubes = [
  { color: 'from-primary to-navy', delay: 0, orbit: 0 },
  { color: 'from-frost to-primary', delay: 0.3, orbit: 90 },
  { color: 'from-mid to-frost', delay: 0.6, orbit: 180 },
  { color: 'from-navy to-mid', delay: 0.9, orbit: 270 },
]

export default function LoadingOverlay() {
  const [loading, setLoading] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let raf: number
    let start = performance.now()
    const duration = 2200

    const tick = (now: number) => {
      const elapsed = now - start
      const raw = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - raw, 3)
      setProgress(Math.round(eased * 100))
      if (raw < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    const reveal = () => {
      setProgress(100)
      setTimeout(() => setLoading(false), 400)
    }

    const fontsReady = document.fonts?.ready ?? Promise.resolve()
    const videosReady = Promise.all(
      Array.from(document.querySelectorAll('video')).map(
        (v) => new Promise<void>((res) => {
          if ((v as HTMLVideoElement).readyState >= 2) return res()
          v.addEventListener('loadeddata', () => res(), { once: true })
          setTimeout(res, 4000)
        }),
      ),
    )
    const imagesReady = Promise.all(
      Array.from(document.querySelectorAll('img')).map(
        (img) => new Promise<void>((res) => {
          if ((img as HTMLImageElement).complete) return res()
          img.addEventListener('load', () => res(), { once: true })
          img.addEventListener('error', () => res(), { once: true })
          setTimeout(res, 4000)
        }),
      ),
    )

    Promise.all([fontsReady, videosReady, imagesReady]).then(reveal)

    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-base"
        >
          <style>{`
            @keyframes cube-orbit {
              0%   { transform: translate(0, 0)        rotateX(0deg)   rotateY(0deg)   scale(1);   opacity: 1; }
              25%  { transform: translate(40px, -40px)  rotateX(90deg)  rotateY(180deg) scale(0.7); opacity: 0.7; }
              50%  { transform: translate(0, -60px)     rotateX(180deg) rotateY(360deg) scale(0.5); opacity: 0.5; }
              75%  { transform: translate(-40px, -40px) rotateX(270deg) rotateY(540deg) scale(0.7); opacity: 0.7; }
              100% { transform: translate(0, 0)         rotateX(360deg) rotateY(720deg) scale(1);   opacity: 1; }
            }
            @keyframes cube-float {
              0%, 100% { transform: translateY(0)   rotateZ(0deg); }
              50%      { transform: translateY(-12px) rotateZ(180deg); }
            }
            @keyframes cube-pulse {
              0%, 100% { box-shadow: 0 0 0 0 rgba(29,79,143,0.3); }
              50%      { box-shadow: 0 0 24px 4px rgba(30,111,168,0.25); }
            }
          `}</style>

          {/* Ambient glow */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/8 blur-[120px]" />
          </div>

          {/* 4-cube physics assembly */}
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-32 w-32"
            style={{ perspective: '600px' }}
          >
            {cubes.map((c, i) => (
              <div
                key={i}
                className="absolute left-1/2 top-1/2"
                style={{
                  width: 28,
                  height: 28,
                  marginLeft: -14,
                  marginTop: -14,
                  transformOrigin: '50% 50%',
                  animation: `cube-orbit 3.2s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite`,
                  animationDelay: `${c.delay}s`,
                }}
              >
                <div
                  className={`h-full w-full rounded-md bg-gradient-to-br ${c.color}`}
                  style={{
                    animation: `cube-float 1.6s ease-in-out infinite, cube-pulse 2s ease-in-out infinite`,
                    animationDelay: `${c.delay}s, ${c.delay + 0.2}s`,
                  }}
                />
              </div>
            ))}

            {/* Center core */}
            <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-frost to-primary shadow-[0_0_20px_rgba(30,111,168,0.5)]" />
          </motion.div>

          {/* Brand text */}
          <motion.div
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 text-center"
          >
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.35em] text-muted">
              The Edge Agent
            </p>
          </motion.div>

          {/* Progress bar */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0.5 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mt-6 w-48"
          >
            <div className="relative h-[3px] overflow-hidden rounded-full bg-navy/10">
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-primary via-mid to-frost"
                style={{ width: `${progress}%` }}
                transition={{ duration: 0.15 }}
              />
            </div>
            <p className="mt-3 text-center font-mono text-[10px] font-medium tabular-nums tracking-wider text-muted/60">
              {progress}%
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
