'use client'

import { useState, useEffect, useMemo, useCallback, useId } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BarChart3, LineChart, PieChart, TrendingUp, ChevronLeft, ChevronRight } from 'lucide-react'
import {
  arcPath,
  buildDonutSegments,
  toLinePath,
  LINE_CHART_PAD,
  xAtIndex,
  yAtPercent,
  plotWidth,
  plotHeight,
} from '@/components/why-ffi/chartUtils'
import { useAnimatedNumber } from '@/hooks/useInViewAnimation'
import BarrierRadarChart from '@/components/why-ffi/BarrierRadarChart'
import FutureStackedAreaChart from '@/components/why-ffi/FutureStackedAreaChart'

const ROTATE_MS = 3000

const SLIDES = [
  {
    id: 'growth',
    tag: 'Primary Analytics',
    title: 'Student Startup Awareness Growth in Tamil Nadu',
    subtitle: '2020 → 2035 · Slow rise, then FFI acceleration',
    icon: LineChart,
    accent: 'violet',
  },
  {
    id: 'barriers',
    tag: 'Barrier Analysis',
    title: 'Barrier Analysis — Why students never enter startup ecosystems',
    subtitle: 'Radar view of gaps blocking student founders',
    icon: BarChart3,
    accent: 'sky',
  },
  {
    id: 'demand',
    tag: 'Student Demand',
    title: 'What students actually want to learn',
    subtitle: 'Startup building & AI lead the next generation',
    icon: PieChart,
    accent: 'cyan',
  },
  {
    id: 'ecosystem',
    tag: 'Future Projection',
    title: 'Future Student Founder Ecosystem',
    subtitle: '2025 → 2035 exponential ecosystem growth',
    icon: TrendingUp,
    accent: 'fuchsia',
  },
] as const

/* ─── Line chart data ─── */
const YEARS_LINE = [2020, 2022, 2024, 2026, 2028, 2030, 2032, 2035]
const SERIES_LINE = {
  awareness: [8, 12, 18, 28, 45, 62, 78, 92],
  participation: [5, 8, 14, 22, 38, 55, 70, 85],
  ffiImpact: [2, 3, 5, 18, 48, 72, 88, 98],
}
const LINE_COLORS = {
  awareness: '#a78bfa',
  participation: '#38bdf8',
  ffiImpact: '#22d3ee',
}

/* ─── Doughnut data ─── */
const SEGMENTS = [
  { label: 'Startup Building', value: 34, color: '#a78bfa' },
  { label: 'AI Tools', value: 28, color: '#38bdf8' },
  { label: 'Public Speaking', value: 16, color: '#22d3ee' },
  { label: 'Finance Basics', value: 12, color: '#818cf8' },
  { label: 'Leadership', value: 10, color: '#c084fc' },
]
const DONUT_R = 72
const DONUT_STROKE = 22

type PanelProps = { slideKey: number; inView: boolean; compact?: boolean }

const LINE_LEGEND = [
  { label: 'Startup Awareness', short: 'Awareness', color: LINE_COLORS.awareness },
  { label: 'Student Participation', short: 'Participation', color: LINE_COLORS.participation },
  { label: 'Projected FFI Impact', short: 'FFI Impact', color: LINE_COLORS.ffiImpact },
] as const

function LinePanel({ inView, slideKey, compact }: PanelProps) {
  const uid = useId().replace(/:/g, '')
  const w = 800
  const h = compact ? 360 : 320
  const pad = LINE_CHART_PAD
  const strokeW = compact ? 3 : 2.5
  const labelSize = compact ? 11 : 10
  const pw = plotWidth(w, pad)
  const ph = plotHeight(h, pad)
  const y75 = yAtPercent(75, h, pad)
  const legendDotR = compact ? 6.5 : 7.5
  const legendFont = compact ? 13 : 14
  const legendRowGap = compact ? 22 : 24
  const legendX = pad.left + 12
  const legendY = y75 - 52

  const paths = useMemo(
    () => ({
      awareness: toLinePath(SERIES_LINE.awareness, w, h, pad),
      participation: toLinePath(SERIES_LINE.participation, w, h, pad),
      ffiImpact: toLinePath(SERIES_LINE.ffiImpact, w, h, pad),
    }),
    [h]
  )

  return (
    <div className={`flex h-full min-h-0 flex-1 flex-col ${compact ? '' : 'min-h-[320px]'}`}>
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className={`w-full flex-1 ${compact ? 'min-h-[300px]' : 'min-h-[280px]'}`}
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id={`hub-ffi-area-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(34,211,238,0.35)" />
            <stop offset="100%" stopColor="rgba(34,211,238,0)" />
          </linearGradient>
          <filter id={`hub-glow-${uid}`}>
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <clipPath id={`plot-clip-${uid}`}>
            <rect x={pad.left} y={pad.top} width={pw} height={ph} rx={4} />
          </clipPath>
        </defs>

        {/* Y-axis grid */}
        {[0, 25, 50, 75, 100].map((tick) => {
          const y = yAtPercent(tick, h, pad)
          return (
            <g key={tick}>
              <line
                x1={pad.left}
                y1={y}
                x2={w - pad.right}
                y2={y}
                stroke={tick === 75 ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.05)'}
                strokeDasharray={tick === 75 ? '0' : '4 6'}
              />
              <text
                x={pad.left - 8}
                y={y + 4}
                textAnchor="end"
                fill="#94a3b8"
                fontSize={labelSize}
              >
                {tick}%
              </text>
            </g>
          )
        })}

        {/* Plot area border */}
        <rect
          x={pad.left}
          y={pad.top}
          width={pw}
          height={ph}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          rx={4}
        />

        {/* Lines + area (clipped above year labels) */}
        <g clipPath={`url(#plot-clip-${uid})`}>
          <motion.path
            key={`area-${slideKey}`}
            d={paths.ffiImpact.area}
            fill={`url(#hub-ffi-area-${uid})`}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8 }}
          />
          {(
            [
              ['awareness', paths.awareness, LINE_COLORS.awareness],
              ['participation', paths.participation, LINE_COLORS.participation],
              ['ffiImpact', paths.ffiImpact, LINE_COLORS.ffiImpact],
            ] as const
          ).map(([key, path, stroke], idx) => (
            <motion.path
              key={`${key}-${slideKey}`}
              d={path.line}
              fill="none"
              stroke={stroke}
              strokeWidth={strokeW}
              strokeLinecap="round"
              strokeLinejoin="round"
              filter={`url(#hub-glow-${uid})`}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={inView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
              transition={{ duration: 1.2, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
            />
          ))}
        </g>

        {/* In-chart legend near 75% — no background box */}
        <g>
          {LINE_LEGEND.map((item, i) => (
            <g
              key={item.label}
              transform={`translate(${legendX}, ${legendY + i * legendRowGap})`}
            >
              <circle
                cx={legendDotR}
                cy={0}
                r={legendDotR}
                fill={item.color}
                style={{ filter: `drop-shadow(0 0 8px ${item.color})` }}
              />
              <text
                x={legendDotR * 2 + 10}
                y={5}
                fill="#f8fafc"
                fontSize={legendFont}
                fontWeight="600"
              >
                {item.label}
              </text>
            </g>
          ))}
        </g>

        {/* X-axis years — below plot, aligned to data points */}
        {YEARS_LINE.map((year, i) => {
          const x = xAtIndex(i, YEARS_LINE.length, w, pad)
          const anchor =
            i === 0 ? 'start' : i === YEARS_LINE.length - 1 ? 'end' : 'middle'
          return (
            <text
              key={year}
              x={x}
              y={h - 12}
              textAnchor={anchor}
              fill="#94a3b8"
              fontSize={labelSize}
            >
              {year}
            </text>
          )
        })}
      </svg>
    </div>
  )
}

function RadarPanel({ inView, slideKey }: PanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="flex h-full min-h-[300px] flex-1 flex-col px-1"
    >
      <BarrierRadarChart animateKey={slideKey} play={inView} />
    </motion.div>
  )
}

function DoughnutPanel({ inView, slideKey, compact }: PanelProps) {
  const [highlight, setHighlight] = useState(0)
  const segments = useMemo(() => buildDonutSegments(SEGMENTS), [])
  const highlighted = SEGMENTS[highlight]
  const animatedPct = useAnimatedNumber(highlighted.value, inView, 600, 0)

  useEffect(() => {
    setHighlight(0)
  }, [slideKey])

  useEffect(() => {
    if (!inView) return
    const t = setInterval(() => setHighlight((h) => (h + 1) % SEGMENTS.length), 2800)
    return () => clearInterval(t)
  }, [inView, slideKey])

  const size = compact ? 190 : 200

  return (
    <div
      className={`flex h-full flex-1 flex-col items-center ${
        compact ? 'min-h-[280px] gap-4' : 'min-h-[320px] gap-6 md:flex-row md:items-center md:gap-8'
      }`}
    >
      <div
        className="relative shrink-0"
        style={{ width: size, height: size }}
      >
        <motion.div
          className="absolute inset-0 rounded-full opacity-40 blur-xl"
          animate={{
            background: `radial-gradient(circle, ${highlighted.color}55 0%, transparent 70%)`,
          }}
          transition={{ duration: 0.5 }}
        />
        <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden>
          <circle
            cx="100"
            cy="100"
            r={DONUT_R}
            fill="none"
            stroke="rgba(255,255,255,0.07)"
            strokeWidth={DONUT_STROKE}
          />
          {segments.map((seg, i) => {
            const d = arcPath(100, 100, DONUT_R, seg.start, seg.end)
            const isHi = highlight === i
            return (
              <motion.path
                key={`${seg.label}-${slideKey}`}
                d={d}
                fill="none"
                stroke={seg.color}
                strokeWidth={isHi ? DONUT_STROKE + 4 : DONUT_STROKE}
                strokeLinecap="butt"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={
                  inView
                    ? {
                        pathLength: 1,
                        opacity: isHi ? 1 : 0.75,
                      }
                    : { pathLength: 0, opacity: 0 }
                }
                transition={{
                  pathLength: { duration: 0.9, delay: 0.05 + i * 0.1, ease: [0.22, 1, 0.36, 1] },
                  opacity: { duration: 0.3, delay: 0.05 + i * 0.1 },
                }}
                style={{
                  filter: isHi ? `drop-shadow(0 0 12px ${seg.color})` : undefined,
                  cursor: 'pointer',
                }}
                onMouseEnter={() => setHighlight(i)}
              />
            )
          })}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${highlight}-${slideKey}`}
              initial={{ opacity: 0, scale: 0.85, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -4 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className={`font-inter font-bold tabular-nums text-white ${compact ? 'text-2xl' : 'text-4xl'}`}>
                {animatedPct}%
              </p>
              <p
                className={`font-inter mt-0.5 text-slate-400 ${compact ? 'max-w-[90px] text-[9px] leading-tight' : 'max-w-[120px] text-xs'}`}
              >
                {highlighted.label}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <ul className={`w-full flex-1 ${compact ? 'grid grid-cols-2 gap-1.5' : 'space-y-1.5'}`}>
        {SEGMENTS.map((s, i) => (
          <motion.li
            key={s.label}
            initial={{ opacity: 0, x: 10 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.35 + i * 0.06 }}
            className={`flex cursor-pointer items-center justify-between rounded-lg border transition-all duration-300 ${
              compact ? 'px-2 py-1.5' : 'px-3 py-2'
            } ${
              highlight === i
                ? 'border-white/15 bg-white/10 shadow-[0_0_20px_rgba(139,92,246,0.15)]'
                : 'border-transparent bg-white/[0.02] hover:bg-white/5'
            }`}
            onMouseEnter={() => setHighlight(i)}
          >
            <span className="flex min-w-0 items-center gap-1.5">
              <span
                className={`shrink-0 rounded-full ${compact ? 'h-1.5 w-1.5' : 'h-2 w-2'}`}
                style={{ background: s.color, boxShadow: highlight === i ? `0 0 6px ${s.color}` : undefined }}
              />
              <span className={`truncate font-inter text-slate-300 ${compact ? 'text-[9px]' : 'text-xs'}`}>
                {s.label}
              </span>
            </span>
            <span className={`shrink-0 font-inter font-semibold tabular-nums text-white ${compact ? 'text-[10px]' : 'text-xs'}`}>
              {s.value}%
            </span>
          </motion.li>
        ))}
      </ul>
    </div>
  )
}

function StackedAreaPanel({ inView, slideKey }: PanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="flex h-full min-h-[300px] flex-1 flex-col px-1"
    >
      <FutureStackedAreaChart animateKey={slideKey} play={inView} />
    </motion.div>
  )
}

const PANELS = [LinePanel, RadarPanel, DoughnutPanel, StackedAreaPanel]

type RotatingAnalyticsHubProps = {
  inView: boolean
  compact?: boolean
}

export default function RotatingAnalyticsHub({ inView, compact = false }: RotatingAnalyticsHubProps) {
  const [active, setActive] = useState(0)
  const [slideKey, setSlideKey] = useState(0)
  const [paused, setPaused] = useState(false)
  const [progress, setProgress] = useState(0)

  const goTo = useCallback((index: number) => {
    setActive(index)
    setSlideKey((k) => k + 1)
    setProgress(0)
  }, [])

  const next = useCallback(() => {
    goTo((active + 1) % SLIDES.length)
  }, [active, goTo])

  const prev = useCallback(() => {
    goTo((active - 1 + SLIDES.length) % SLIDES.length)
  }, [active, goTo])

  useEffect(() => {
    if (!inView || paused) return
    setProgress(0)
    const start = performance.now()
    let frame: number

    const tick = (now: number) => {
      const t = Math.min((now - start) / ROTATE_MS, 1)
      setProgress(t)
      if (t < 1) {
        frame = requestAnimationFrame(tick)
      } else {
        setActive((a) => {
          setSlideKey((k) => k + 1)
          return (a + 1) % SLIDES.length
        })
      }
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, paused, active, slideKey])

  const slide = SLIDES[active]
  const Panel = PANELS[active]
  const Icon = slide.icon

  return (
    <div
      className={`relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-ffi-border bg-ffi-surface shadow-card ${
        compact ? 'min-h-[500px]' : 'rounded-3xl'
      }`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Progress rail */}
      <div className="absolute inset-x-0 top-0 flex h-1 bg-white/5">
        {SLIDES.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => goTo(i)}
            className="relative flex-1 overflow-hidden focus:outline-none"
            aria-label={`View ${s.title}`}
          >
            <span
              className={`absolute inset-0 transition-colors ${
                i === active ? 'bg-violet-500/30' : 'bg-transparent hover:bg-white/5'
              }`}
            />
            {i === active && (
              <motion.span
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-ffi-purple to-ffi-cyan"
                style={{ width: `${progress * 100}%` }}
              />
            )}
          </button>
        ))}
      </div>

      <div className={`flex flex-1 flex-col ${compact ? 'p-4 pt-6' : 'p-6 md:p-8 pt-8'}`}>
        {/* Header + nav */}
        <div className={`flex flex-col gap-3 ${compact ? '' : 'gap-5 lg:flex-row lg:items-start lg:justify-between'}`}>
          <div className="min-w-0 flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4 }}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center justify-center rounded-lg bg-violet-500/20 text-violet-300 ${
                      compact ? 'h-6 w-6' : 'h-8 w-8'
                    }`}
                  >
                    <Icon className={compact ? 'h-3 w-3' : 'h-4 w-4'} />
                  </span>
                  <p
                    className={`font-inter font-semibold uppercase tracking-[0.15em] text-violet-400/90 ${
                      compact ? 'text-[9px]' : 'text-[11px] tracking-[0.2em]'
                    }`}
                  >
                    {slide.tag}
                  </p>
                </div>
                <h3
                  className={`font-inter mt-2 font-bold leading-snug text-white ${
                    compact ? 'line-clamp-2 text-sm' : 'mt-3 text-xl md:text-2xl'
                  }`}
                >
                  {slide.title}
                </h3>
                {!compact && (
                  <p className="font-inter mt-2 text-sm text-slate-500">{slide.subtitle}</p>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className={`flex items-center gap-1.5 shrink-0 ${compact ? 'justify-between' : 'gap-2'}`}>
            <button
              type="button"
              onClick={prev}
              className={`flex items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition hover:bg-white/10 hover:text-white ${
                compact ? 'h-7 w-7' : 'h-10 w-10 rounded-xl'
              }`}
              aria-label="Previous chart"
            >
              <ChevronLeft className={compact ? 'h-3.5 w-3.5' : 'h-5 w-5'} />
            </button>
            <div
              className={`flex gap-1 rounded-lg border border-white/10 bg-white/5 ${
                compact ? 'flex-1 justify-center p-1' : 'gap-1.5 rounded-xl p-1.5'
              }`}
            >
              {SLIDES.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => goTo(i)}
                  className={`rounded-md font-inter font-semibold uppercase tracking-wider transition-all ${
                    compact ? 'px-2 py-1 text-[8px]' : 'rounded-lg px-3 py-1.5 text-[10px]'
                  } ${
                    i === active
                      ? 'bg-ffi-purple-deep text-white shadow-glow'
                      : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {s.id === 'growth' ? 'Growth' : s.id === 'barriers' ? 'Gaps' : s.id === 'demand' ? 'Demand' : 'Future'}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              className={`flex items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition hover:bg-white/10 hover:text-white ${
                compact ? 'h-7 w-7' : 'h-10 w-10 rounded-xl'
              }`}
              aria-label="Next chart"
            >
              <ChevronRight className={compact ? 'h-3.5 w-3.5' : 'h-5 w-5'} />
            </button>
          </div>
        </div>

        {/* Chart stage */}
        <div
          className={`relative flex min-h-0 flex-1 flex-col overflow-hidden ${
            compact ? 'mt-3 min-h-[300px]' : 'mt-8 min-h-[340px]'
          }`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`panel-${active}-${slideKey}`}
              className="flex h-full min-h-0 flex-1 flex-col"
              initial={{ opacity: 0, x: 20, filter: 'blur(6px)' }}
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, x: -16, filter: 'blur(6px)' }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <Panel slideKey={slideKey} inView={inView} compact={compact} />
            </motion.div>
          </AnimatePresence>
        </div>

        {!compact && (
          <p className="mt-6 text-center font-inter text-[11px] text-slate-600">
            {paused ? 'Paused · ' : 'Auto-cycling · '}
            Chart {active + 1} of {SLIDES.length} — all FFI insights in one view
          </p>
        )}
        {compact && (
          <p className="mt-3 text-center font-inter text-[9px] text-slate-600">
            {paused ? 'Paused' : 'Live'} · {active + 1}/{SLIDES.length}
          </p>
        )}
      </div>
    </div>
  )
}
