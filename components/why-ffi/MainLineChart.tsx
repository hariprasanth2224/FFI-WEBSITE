'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { useInViewOnce } from '@/hooks/useInViewAnimation'

const YEARS = [2020, 2022, 2024, 2026, 2028, 2030, 2032, 2035]

const SERIES = {
  awareness: [8, 12, 18, 28, 45, 62, 78, 92],
  participation: [5, 8, 14, 22, 38, 55, 70, 85],
  ffiImpact: [2, 3, 5, 18, 48, 72, 88, 98],
}

const COLORS = {
  awareness: { stroke: '#a78bfa', glow: 'rgba(167,139,250,0.5)' },
  participation: { stroke: '#38bdf8', glow: 'rgba(56,189,248,0.5)' },
  ffiImpact: { stroke: '#22d3ee', glow: 'rgba(34,211,238,0.6)' },
}

function toPath(data: number[], w: number, h: number, pad = 12) {
  const max = 100
  const innerW = w - pad * 2
  const innerH = h - pad * 2
  const points = data.map((v, i) => {
    const x = pad + (i / (data.length - 1)) * innerW
    const y = pad + innerH - (v / max) * innerH
    return [x, y] as const
  })
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0]} ${p[1]}`).join(' ')
  const area =
    line +
    ` L ${points[points.length - 1][0]} ${h - pad} L ${points[0][0]} ${h - pad} Z`
  return { line, area, points }
}

export default function MainLineChart() {
  const { ref, inView } = useInViewOnce(0.15)
  const [hoverIdx, setHoverIdx] = useState<number | null>(4)
  const w = 800
  const h = 280

  const paths = useMemo(
    () => ({
      awareness: toPath(SERIES.awareness, w, h),
      participation: toPath(SERIES.participation, w, h),
      ffiImpact: toPath(SERIES.ffiImpact, w, h),
    }),
    []
  )

  return (
    <div ref={ref} className="analytics-glass relative overflow-hidden rounded-3xl p-6 md:p-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.2em] text-violet-400/80">
            Primary Analytics
          </p>
          <h3 className="font-inter mt-1 text-xl font-bold text-white md:text-2xl">
            Student Startup Awareness Growth in Tamil Nadu
          </h3>
        </div>
        <div className="flex flex-wrap gap-4">
          {(
            [
              ['Startup Awareness', COLORS.awareness.stroke],
              ['Student Participation', COLORS.participation.stroke],
              ['Projected FFI Impact', COLORS.ffiImpact.stroke],
            ] as const
          ).map(([label, color]) => (
            <div key={label} className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full" style={{ background: color, boxShadow: `0 0 8px ${color}` }} />
              <span className="font-inter text-xs text-slate-400">{label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="relative">
        <svg
          viewBox={`0 0 ${w} ${h}`}
          className="w-full h-auto"
          preserveAspectRatio="xMidYMid meet"
          onMouseLeave={() => setHoverIdx(null)}
        >
          <defs>
            <linearGradient id="ffi-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(34,211,238,0.35)" />
              <stop offset="100%" stopColor="rgba(34,211,238,0)" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {[0, 25, 50, 75, 100].map((tick) => {
            const y = 12 + (h - 24) - (tick / 100) * (h - 24)
            return (
              <g key={tick}>
                <line x1={12} y1={y} x2={w - 12} y2={y} stroke="rgba(255,255,255,0.06)" strokeDasharray="4 6" />
                <text x={0} y={y + 4} className="fill-slate-600 text-[10px] font-inter">
                  {tick}%
                </text>
              </g>
            )
          })}

          {YEARS.map((year, i) => {
            const x = 12 + (i / (YEARS.length - 1)) * (w - 24)
            return (
              <text
                key={year}
                x={x}
                y={h - 2}
                textAnchor="middle"
                className="fill-slate-500 text-[10px] font-inter"
              >
                {year}
              </text>
            )
          })}

          <motion.path
            d={paths.ffiImpact.area}
            fill="url(#ffi-area)"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.6 }}
          />

          {(
            [
              ['awareness', paths.awareness],
              ['participation', paths.participation],
              ['ffiImpact', paths.ffiImpact],
            ] as const
          ).map(([key, path], idx) => (
            <motion.path
              key={key}
              d={path.line}
              fill="none"
              stroke={COLORS[key].stroke}
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#glow)"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={inView ? { pathLength: 1, opacity: 1 } : {}}
              transition={{ duration: 1.8, delay: 0.2 + idx * 0.15, ease: 'easeOut' }}
            />
          ))}

          {YEARS.map((_, i) => {
            const x = 12 + (i / (YEARS.length - 1)) * (w - 24)
            return (
              <rect
                key={i}
                x={x - 30}
                y={0}
                width={60}
                height={h}
                fill="transparent"
                onMouseEnter={() => setHoverIdx(i)}
              />
            )
          })}

          {hoverIdx !== null &&
            paths.ffiImpact.points[hoverIdx] && (
              <g>
                <line
                  x1={paths.ffiImpact.points[hoverIdx][0]}
                  y1={12}
                  x2={paths.ffiImpact.points[hoverIdx][0]}
                  y2={h - 24}
                  stroke="rgba(255,255,255,0.15)"
                  strokeDasharray="4 4"
                />
                {(['awareness', 'participation', 'ffiImpact'] as const).map((key) => (
                  <circle
                    key={key}
                    cx={paths[key].points[hoverIdx][0]}
                    cy={paths[key].points[hoverIdx][1]}
                    r={5}
                    fill={COLORS[key].stroke}
                    stroke="#050816"
                    strokeWidth={2}
                  />
                ))}
              </g>
            )}
        </svg>

        {hoverIdx !== null && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="analytics-glass absolute right-4 top-4 rounded-2xl px-4 py-3 md:right-8"
          >
            <p className="font-inter text-xs font-semibold text-violet-300">{YEARS[hoverIdx]}</p>
            <p className="font-inter mt-1 text-[11px] text-slate-400">
              Awareness <span className="text-violet-300">{SERIES.awareness[hoverIdx]}%</span>
            </p>
            <p className="font-inter text-[11px] text-slate-400">
              Participation <span className="text-sky-300">{SERIES.participation[hoverIdx]}%</span>
            </p>
            <p className="font-inter text-[11px] text-slate-400">
              FFI Impact <span className="text-cyan-300">{SERIES.ffiImpact[hoverIdx]}%</span>
            </p>
          </motion.div>
        )}
      </div>
    </div>
  )
}
