'use client'

import { motion } from 'framer-motion'
import { useInViewOnce } from '@/hooks/useInViewAnimation'

const BARS = [
  { label: 'No startup exposure', value: 72, color: 'from-violet-500 to-purple-600' },
  { label: 'No mentors', value: 61, color: 'from-indigo-500 to-violet-600' },
  { label: 'Fear of failure', value: 49, color: 'from-sky-500 to-indigo-500' },
  { label: 'No practical learning', value: 58, color: 'from-cyan-500 to-sky-500' },
  { label: 'No innovation platform', value: 44, color: 'from-fuchsia-500 to-violet-500' },
]

export default function BarrierBarChart() {
  const { ref, inView } = useInViewOnce(0.2)

  return (
    <div ref={ref} className="analytics-glass h-full rounded-3xl p-6">
      <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
        Barrier Analysis
      </p>
      <h3 className="font-inter mt-2 text-lg font-bold leading-snug text-white">
        Why students never enter startup ecosystems
      </h3>
      <div className="mt-6 space-y-4">
        {BARS.map((bar, i) => (
          <div key={bar.label}>
            <div className="mb-1.5 flex justify-between gap-2">
              <span className="font-inter text-xs text-slate-400">{bar.label}</span>
              <span className="font-inter shrink-0 text-xs font-semibold text-white">{bar.value}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/5">
              <motion.div
                className={`h-full rounded-full bg-gradient-to-r ${bar.color} shadow-[0_0_12px_rgba(139,92,246,0.4)]`}
                initial={{ width: 0 }}
                animate={inView ? { width: `${bar.value}%` } : {}}
                transition={{ duration: 1, delay: 0.15 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
