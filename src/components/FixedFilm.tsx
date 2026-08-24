import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, ScrollTrigger } from '../lib/gsap'
import film from '../assets/film.mp4'

/**
 * The Edge Agent cinematic backdrop.
 * A fixed, muted film backdrop. On desktop it is fully controlled by scroll
 * position — no player UI; GSAP maps the page scroll 0->1 onto the video
 * timeline (scrub). Compact / touch devices play it as a looping ambient film.
 * Reduced-motion users get a static, darkened frame.
 */
export default function FixedFilm() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const scaleRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const video = videoRef.current
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (reduce) {
        video?.pause()
        return
      }
      if (!video) return

      const wireScrub = () => {
        if (!video) return
        const duration = video.duration
        if (!isFinite(duration) || duration <= 0) return

        ScrollTrigger.create({
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
          onUpdate: (self) => {
            const target = self.progress * duration
            if (Math.abs(video.currentTime - target) > 0.06) {
              video.currentTime = target
            }
          },
        })
      }

      // Compact / touch devices: per-tick currentTime seeks are decode- and
      // battery-heavy, so the film plays (and loops) natively instead of scrubbing.
      const compact =
        window.matchMedia('(max-width: 767px)').matches || window.matchMedia('(pointer: coarse)').matches

      if (!compact) {
        video.addEventListener('loadedmetadata', wireScrub)
      } else {
        video.loop = true
      }
      video.play().catch(() => {})

      const onVisibility = () => {
        if (document.hidden) video.pause()
      }
      document.addEventListener('visibilitychange', onVisibility)

      if (scaleRef.current) {
        gsap.fromTo(
          scaleRef.current,
          { scale: 1.04 },
          {
            scale: 1.14,
            ease: 'none',
            scrollTrigger: {
              trigger: document.body,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 1.5,
            },
          },
        )
      }

      return () => {
        video?.removeEventListener('loadedmetadata', wireScrub)
        document.removeEventListener('visibilitychange', onVisibility)
      }
    },
    { scope: wrapRef },
  )

  return (
    <div ref={wrapRef} className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
      <div ref={scaleRef} className="absolute inset-0 will-change-transform">
        <video
          ref={videoRef}
          src={film}
          muted
          playsInline
          preload="auto"
          tabIndex={-1}
          className="h-full w-full object-cover opacity-[0.38] saturate-[1.15]"
        />
      </div>
      {/* Readability layers */}
      <div className="absolute inset-0 bg-base/80" />
      <div className="absolute inset-0 bg-gradient-to-b from-base via-base/70 to-base" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#f4f7fa_85%)]" />
      {/* Film grain */}
      <div className="absolute inset-0 opacity-[0.04] mix-blend-overlay" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)'/%3E%3C/svg%3E")` }} />
    </div>
  )
}