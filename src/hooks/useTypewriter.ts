import { useRef, useState, useEffect } from 'react'

export type TypewriterOptions = {
  speed?: number
  delay?: number
  enabled?: boolean
}

export function useTypewriter(text: string, { speed = 42, delay = 500, enabled = true }: TypewriterOptions = {}) {
  const [output, setOutput] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!enabled) {
      setOutput('')
      setDone(false)
      return
    }
    let i = 0
    let cancelled = false
    let timer: ReturnType<typeof setTimeout>

    setOutput('')
    setDone(false)

    const tick = () => {
      if (cancelled) return
      i += 1
      setOutput(text.slice(0, i))
      if (i >= text.length) {
        setDone(true)
        return
      }
      timer = setTimeout(tick, speed + Math.random() * 34)
    }

    timer = setTimeout(tick, delay)
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [text, speed, delay, enabled])

  return { output, done }
}