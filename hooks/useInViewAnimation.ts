'use client'

import { useEffect, useState } from 'react'
import { useInView } from 'react-intersection-observer'

export function useInViewOnce(threshold = 0.2) {
  const { ref, inView } = useInView({ threshold, triggerOnce: true })
  return { ref, inView }
}

/** Smooth ease-out — slow start, gentle landing on final value */
function easeOutSmooth(t: number) {
  return 1 - Math.pow(1 - t, 5)
}

export function useAnimatedNumber(
  target: number,
  active: boolean,
  duration = 3600,
  decimals = 0,
  startDelay = 0
) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!active) return

    setValue(0)
    let frame = 0
    let delayTimer: ReturnType<typeof setTimeout>

    const run = () => {
      const start = performance.now()

      const tick = (now: number) => {
        const t = Math.min((now - start) / duration, 1)
        const eased = easeOutSmooth(t)
        setValue(Number((eased * target).toFixed(decimals)))
        if (t < 1) frame = requestAnimationFrame(tick)
      }

      frame = requestAnimationFrame(tick)
    }

    delayTimer = setTimeout(run, startDelay)

    return () => {
      clearTimeout(delayTimer)
      cancelAnimationFrame(frame)
    }
  }, [target, active, duration, decimals, startDelay])

  return value
}

export type CounterFormat = {
  target: number
  decimals?: number
  prefix?: string
  suffix?: string
  /** Count-up duration in ms */
  duration?: number
  /** Delay before count starts (ms) */
  startDelay?: number
}

export function formatCounter(
  value: number,
  { decimals = 0, prefix = '', suffix = '' }: CounterFormat
) {
  const num =
    decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString()
  return `${prefix}${num}${suffix}`
}
