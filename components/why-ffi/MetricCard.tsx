'use client'

import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown } from 'lucide-react'
import {
  useAnimatedNumber,
  formatCounter,
  type CounterFormat,
} from '@/hooks/useInViewAnimation'

type MetricCardProps = {
  title: string
  counter: CounterFormat
  description: string
  trend?: 'up' | 'down'
  trendLabel?: string
  delay?: number
  inView: boolean
}

export default function MetricCard({
  title,
  counter,
  description,
  trend = 'up',
  trendLabel,
  delay = 0,
  inView,
}: MetricCardProps) {
  const countDuration = counter.duration ?? 4000
  const countDelay = counter.startDelay ?? Math.round(delay * 400)

  const animated = useAnimatedNumber(
    counter.target,
    inView,
    countDuration,
    counter.decimals ?? 0,
    countDelay
  )

  const displayValue = formatCounter(animated, counter)

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      className="analytics-metric-border group h-full"
    >
      <div className="analytics-glass relative h-full overflow-hidden rounded-[23px] p-6 transition-all duration-500 group-hover:shadow-[0_0_40px_rgba(139,92,246,0.28)] group-hover:border-violet-500/20">
        <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-violet-500/25 blur-3xl opacity-60 transition-opacity duration-500 group-hover:opacity-100" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-violet-600/5 via-transparent to-cyan-500/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <p className="relative font-inter text-[11px] font-semibold uppercase tracking-[0.2em] text-ffi-label">
          {title}
        </p>
        <motion.p
          className="relative font-inter mt-3 tabular-nums text-3xl font-bold tracking-tight text-white md:text-4xl"
          initial={{ opacity: 0.4 }}
          animate={inView ? { opacity: 1 } : { opacity: 0.4 }}
          transition={{ duration: 0.5, delay: countDelay / 1000 }}
        >
          {displayValue}
        </motion.p>
        <p className="relative font-inter mt-2 text-sm leading-relaxed text-ffi-muted">
          {description}
        </p>
        {trendLabel && (
          <div className="relative mt-4 flex items-center gap-1.5">
            {trend === 'up' ? (
              <TrendingUp className="h-3.5 w-3.5 text-ffi-success" />
            ) : (
              <TrendingDown className="h-3.5 w-3.5 text-ffi-danger" />
            )}
            <span
              className={`font-inter text-xs font-medium ${
                trend === 'up' ? 'text-ffi-success' : 'text-ffi-danger'
              }`}
            >
              {trendLabel}
            </span>
          </div>
        )}
      </div>
    </motion.div>
  )
}
