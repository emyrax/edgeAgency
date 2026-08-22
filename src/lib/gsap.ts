import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

if (import.meta.env.DEV && typeof window !== 'undefined') {
  ;(window as unknown as { __ST: typeof ScrollTrigger }).__ST = ScrollTrigger
}

export { gsap, ScrollTrigger }