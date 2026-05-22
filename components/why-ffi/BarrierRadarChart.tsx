'use client'

import { useEffect, useState, useMemo } from 'react'
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  type ChartOptions,
} from 'chart.js'
import { Radar } from 'react-chartjs-2'
import { COLORS, GRID_COLOR, TEXT_MUTED, baseChartOptions } from '@/components/why-ffi/chartTheme'

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend)

const LABELS = [
  'No startup exposure',
  'No mentors',
  'Fear of failure',
  'No practical learning',
  'No innovation platform',
]

const VALUES = [72, 61, 49, 58, 44]
const ZERO = [0, 0, 0, 0, 0]

type Props = { animateKey: number; play?: boolean }

export default function BarrierRadarChart({ animateKey, play = true }: Props) {
  const [values, setValues] = useState(ZERO)

  useEffect(() => {
    setValues(ZERO)
    if (!play) return
    const t = window.setTimeout(() => setValues(VALUES), 120)
    return () => clearTimeout(t)
  }, [animateKey, play])

  const data = useMemo(
    () => ({
      labels: LABELS,
      datasets: [
        {
          label: 'Barrier impact %',
          data: values,
          backgroundColor: 'rgba(108, 78, 242, 0.3)',
          borderColor: COLORS.cyan,
          borderWidth: 2.5,
          pointBackgroundColor: COLORS.purple,
          pointBorderColor: COLORS.cyan,
          pointBorderWidth: 2,
          pointRadius: 6,
          pointHoverRadius: 8,
          pointHoverBackgroundColor: COLORS.cyan,
          fill: true,
        },
      ],
    }),
    [values]
  )

  const options = useMemo<ChartOptions<'radar'>>(
    () => ({
      ...baseChartOptions,
      animation: {
        duration: 2000,
        easing: 'easeOutQuart',
      },
      animations: {
        numbers: {
          type: 'number',
          easing: 'easeOutQuart',
          duration: 2000,
          delay: (ctx) => (ctx.dataIndex ?? 0) * 120,
        },
        colors: {
          type: 'color',
          duration: 800,
        },
      },
      scales: {
        r: {
          min: 0,
          max: 80,
          ticks: {
            stepSize: 20,
            color: TEXT_MUTED,
            backdropColor: 'transparent',
            font: { size: 10 },
          },
          grid: { color: GRID_COLOR },
          angleLines: { color: GRID_COLOR },
          pointLabels: {
            color: '#e2e8f0',
            font: { size: 11, weight: 600 },
          },
        },
      },
      plugins: {
        ...baseChartOptions.plugins,
        legend: { display: false },
      },
    }),
    []
  )

  return (
    <div className="h-full min-h-[280px] w-full">
      <Radar key={`radar-${animateKey}`} data={data} options={options} />
    </div>
  )
}
