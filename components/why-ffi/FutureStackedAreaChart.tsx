'use client'

import { useEffect, useState, useMemo } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  type ChartOptions,
} from 'chart.js'
import { Line } from 'react-chartjs-2'
import { COLORS, GRID_COLOR, TEXT_MUTED, baseChartOptions } from '@/components/why-ffi/chartTheme'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip, Legend)

const YEARS = ['2025', '2027', '2029', '2031', '2033', '2035']

const SERIES = [
  {
    label: 'Student founders',
    data: [12, 22, 38, 58, 78, 95],
    borderColor: COLORS.purple,
    backgroundColor: COLORS.purpleLight,
  },
  {
    label: 'Startup clubs',
    data: [8, 18, 32, 52, 72, 88],
    borderColor: COLORS.cyan,
    backgroundColor: COLORS.cyanLight,
  },
  {
    label: 'School innovation labs',
    data: [5, 14, 28, 48, 68, 85],
    borderColor: COLORS.teal,
    backgroundColor: COLORS.tealLight,
  },
  {
    label: 'AI student products',
    data: [3, 12, 26, 45, 65, 82],
    borderColor: COLORS.violet,
    backgroundColor: COLORS.violetLight,
  },
]

const zeroData = (n: number) => Array(n).fill(0)

type Props = { animateKey: number; play?: boolean }

export default function FutureStackedAreaChart({ animateKey, play = true }: Props) {
  const pointCount = YEARS.length
  const [seriesData, setSeriesData] = useState(SERIES.map(() => zeroData(pointCount)))

  useEffect(() => {
    setSeriesData(SERIES.map(() => zeroData(pointCount)))
    if (!play) return
    const t = window.setTimeout(
      () => setSeriesData(SERIES.map((s) => s.data)),
      120
    )
    return () => clearTimeout(t)
  }, [animateKey, play, pointCount])

  const data = useMemo(
    () => ({
      labels: YEARS,
      datasets: SERIES.map((s, i) => ({
        label: s.label,
        data: seriesData[i],
        borderColor: s.borderColor,
        backgroundColor: s.backgroundColor,
        borderWidth: 2.5,
        tension: 0.42,
        fill: true,
        pointRadius: 0,
        pointHoverRadius: 5,
      })),
    }),
    [seriesData]
  )

  const options = useMemo<ChartOptions<'line'>>(
    () => ({
      ...baseChartOptions,
      animation: {
        duration: 2200,
        easing: 'easeOutQuart',
      },
      animations: {
        numbers: {
          type: 'number',
          easing: 'easeOutQuart',
          duration: 2200,
          delay: (ctx) => (ctx.datasetIndex ?? 0) * 180 + (ctx.dataIndex ?? 0) * 40,
        },
        colors: {
          type: 'color',
          duration: 900,
        },
      },
      interaction: { mode: 'index' as const, intersect: false },
      scales: {
        x: {
          stacked: true,
          grid: { color: GRID_COLOR },
          ticks: { color: TEXT_MUTED, font: { size: 11 } },
        },
        y: {
          stacked: true,
          grid: { color: GRID_COLOR },
          ticks: { color: TEXT_MUTED, font: { size: 10 } },
          border: { display: false },
        },
      },
      plugins: {
        ...baseChartOptions.plugins,
        legend: {
          ...baseChartOptions.plugins.legend,
          position: 'bottom' as const,
        },
      },
    }),
    []
  )

  return (
    <div className="h-full min-h-[280px] w-full">
      <Line key={`future-${animateKey}`} data={data} options={options} />
    </div>
  )
}
