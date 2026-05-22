'use client'

import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { useInViewOnce } from '@/hooks/useInViewAnimation'

const YEARS = ['2025', '2027', '2029', '2031', '2033', '2035']
const founders = [12, 22, 38, 58, 78, 95]
const clubs = [8, 18, 32, 52, 72, 88]
const labs = [5, 14, 28, 48, 68, 85]
const aiProducts = [3, 12, 26, 45, 65, 82]

function buildArea(data: number[], w: number, h: number, pad: number) {
  const max = 100
  const innerW = w - pad * 2
  const innerH = h - pad * 2
  const pts = data.map((v, i) => ({
    x: pad + (i / (data.length - 1)) * innerW,
    y: pad + innerH - (v / max) * innerH,
  }))
  const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')
  const area = `${line} L ${pts[pts.length - 1].x} ${h - pad} L ${pts[0].x} ${h - pad} Z`
  return { line, area }
}

export default function EcosystemAreaChart() {
  const { ref, inView } = useInViewOnce(0.2)
  const w = 400
  const h = 200
  const pad = 8

  const paths = useMemo(
    () => ({
      founders: buildArea(founders, w, h, pad),
      clubs: buildArea(clubs, w, h, pad),
      labs: buildArea(labs, w, h, pad),
      ai: buildArea(aiProducts, w, h, pad),
    }),
    []
  )

  const legend = [
    { label: 'Student founders', color: '#a78bfa' },
    { label: 'Startup clubs', color: '#38bdf8' },
    { label: 'School innovation labs', color: '#22d3ee' },
    { label: 'AI student products', color: '#c084fc' },
  ]

  return (
    <div ref={ref} className="analytics-glass h-full rounded-3xl p-6">
      <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
        Future Projection
      </p>
      <h3 className="font-inter mt-2 text-lg font-bold text-white">
        Future Student Founder Ecosystem
      </h3>
      <p className="font-inter mt-1 text-xs text-slate-500">2025 → 2035 exponential growth</p>

      <svg viewBox={`0 0 ${w} ${h}`} className="mt-4 w-full">
        <defs>
          <linearGradient id="eco-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(167,139,250,0.4)" />
            <stop offset="100%" stopColor="rgba(167,139,250,0)" />
          </linearGradient>
        </defs>
        <motion.path
          d={paths.founders.area}
          fill="url(#eco-fill)"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1 }}
        />
        {(
          [
            ['founders', paths.founders, '#a78bfa'],
            ['clubs', paths.clubs, '#38bdf8'],
            ['labs', paths.labs, '#22d3ee'],
            ['ai', paths.ai, '#c084fc'],
          ] as const
        ).map(([key, path, stroke], i) => (
          <motion.path
            key={key}
            d={path.line}
            fill="none"
            stroke={stroke}
            strokeWidth={2}
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={inView ? { pathLength: 1 } : {}}
            transition={{ duration: 1.5, delay: i * 0.12 }}
          />
        ))}
        {YEARS.map((y, i) => (
          <text
            key={y}
            x={pad + (i / (YEARS.length - 1)) * (w - pad * 2)}
            y={h - 2}
            textAnchor="middle"
            className="fill-slate-600 text-[9px] font-inter"
          >
            {y}
          </text>
        ))}
      </svg>

      <div className="mt-4 grid grid-cols-2 gap-2">
        {legend.map((l) => (
          <div key={l.label} className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: l.color }} />
            <span className="font-inter text-[10px] text-slate-500">{l.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
