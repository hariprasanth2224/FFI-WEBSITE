/** Shared Chart.js dark theme for FFI analytics */
export const CHART_BG = '#050816'
export const GRID_COLOR = '#1e2a3a'
export const TEXT_MUTED = '#9ca3af'
export const TEXT_WHITE = '#ffffff'

export const COLORS = {
  purple: '#c084fc',
  cyan: '#38bdf8',
  teal: '#2dd4bf',
  violet: '#7c3aed',
  purpleLight: 'rgba(192, 132, 252, 0.35)',
  cyanLight: 'rgba(56, 189, 248, 0.3)',
  tealLight: 'rgba(45, 212, 191, 0.28)',
  violetLight: 'rgba(124, 58, 237, 0.3)',
}

export const baseChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: true,
      position: 'bottom' as const,
      labels: {
        color: TEXT_MUTED,
        padding: 14,
        font: { size: 11, family: 'Inter, system-ui, sans-serif' },
        usePointStyle: true,
        pointStyleWidth: 8,
      },
    },
    tooltip: {
      backgroundColor: 'rgba(5, 8, 22, 0.95)',
      borderColor: 'rgba(192, 132, 252, 0.4)',
      borderWidth: 1,
      titleColor: TEXT_WHITE,
      bodyColor: TEXT_MUTED,
      padding: 12,
      cornerRadius: 10,
    },
  },
}
