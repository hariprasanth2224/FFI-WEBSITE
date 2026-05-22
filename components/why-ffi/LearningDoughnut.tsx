'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInViewOnce } from '@/hooks/useInViewAnimation'

const SEGMENTS = [
  { label: 'Startup Building', value: 34, color: '#a78bfa' },
  { label: 'AI Tools', value: 28, color: '#38bdf8' },
  { label: 'Public Speaking', value: 16, color: '#22d3ee' },
  { label: 'Finance Basics', value: 12, color: '#818cf8' },
  { label: 'Leadership', value: 10, color: '#c084fc' },
]

const R = 72
const C = 2 * Math.PI * R
let offset = 0

export default function LearningDoughnut() {
  const { ref, inView } = useInViewOnce(0.2)
  const [active, setActive] = useState(0)

  const segments = SEGMENTS.map((s) => {
    const dash = (s.value / 100) * C
    const seg = { ...s, dash, offset }
    offset += dash
    return seg
  })

  return (
    <div ref={ref} className="analytics-glass flex h-full flex-col rounded-3xl p-6">
      <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
        Student Demand
      </p>
      <h3 className="font-inter mt-2 text-lg font-bold text-white">
        What students actually want to learn
      </h3>

      <div className="relative mx-auto my-6 flex aspect-square max-w-[220px] items-center justify-center">
        <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90">
          <circle cx="100" cy="100" r={R} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="20" />
          {segments.map((seg, i) => (
            <motion.circle
              key={seg.label}
              cx="100"
              cy="100"
              r={R}
              fill="none"
              stroke={seg.color}
              strokeWidth={active === i ? 24 : 20}
              strokeLinecap="round"
              strokeDasharray={`${seg.dash} ${C}`}
              strokeDashoffset={-seg.offset}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 + i * 0.08 }}
              style={{
                filter: active === i ? `drop-shadow(0 0 8px ${seg.color})` : undefined,
                cursor: 'pointer',
              }}
              onMouseEnter={() => setActive(i)}
            />
          ))}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <p className="font-inter text-3xl font-bold text-white">{SEGMENTS[active].value}%</p>
          <p className="font-inter mt-1 max-w-[120px] text-xs text-slate-400">{SEGMENTS[active].label}</p>
        </div>
      </div>

      <ul className="mt-auto space-y-2">
        {SEGMENTS.map((s, i) => (
          <li
            key={s.label}
            className={`flex items-center justify-between rounded-xl px-3 py-2 transition-colors ${
              active === i ? 'bg-white/8' : ''
            }`}
            onMouseEnter={() => setActive(i)}
          >
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />
              <span className="font-inter text-xs text-slate-400">{s.label}</span>
            </span>
            <span className="font-inter text-xs font-semibold text-white">{s.value}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
