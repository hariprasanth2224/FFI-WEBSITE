/** SVG arc path from startDeg to endDeg (0° = top, clockwise) */
export function arcPath(
  cx: number,
  cy: number,
  r: number,
  startDeg: number,
  endDeg: number
): string {
  const toRad = (deg: number) => ((deg - 90) * Math.PI) / 180
  const start = toRad(startDeg)
  const end = toRad(endDeg)
  const x1 = cx + r * Math.cos(start)
  const y1 = cy + r * Math.sin(start)
  const x2 = cx + r * Math.cos(end)
  const y2 = cy + r * Math.sin(end)
  const sweep = endDeg - startDeg
  const large = sweep > 180 ? 1 : 0
  return `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`
}

export function buildDonutSegments(
  items: { label: string; value: number; color: string }[],
  gapDeg = 1.5
) {
  let cursor = 0
  return items.map((item) => {
    const sweep = (item.value / 100) * 360 - gapDeg
    const start = cursor + gapDeg / 2
    const end = start + sweep
    cursor += (item.value / 100) * 360
    return { ...item, start, end, sweep }
  })
}

export type ChartPad = { top: number; right: number; bottom: number; left: number }

export const LINE_CHART_PAD: ChartPad = {
  top: 14,
  right: 24,
  bottom: 36,
  left: 52,
}

export function plotWidth(w: number, pad: ChartPad) {
  return w - pad.left - pad.right
}

export function plotHeight(h: number, pad: ChartPad) {
  return h - pad.top - pad.bottom
}

export function xAtIndex(i: number, count: number, w: number, pad: ChartPad) {
  return pad.left + (i / (count - 1)) * plotWidth(w, pad)
}

export function yAtPercent(pct: number, h: number, pad: ChartPad) {
  return pad.top + plotHeight(h, pad) * (1 - pct / 100)
}

export function toLinePath(data: number[], w: number, h: number, pad: ChartPad = LINE_CHART_PAD) {
  const innerW = plotWidth(w, pad)
  const innerH = plotHeight(h, pad)
  const plotBottom = h - pad.bottom
  const points = data.map((v, i) => {
    const x = pad.left + (i / (data.length - 1)) * innerW
    const y = pad.top + innerH - (v / 100) * innerH
    return [x, y] as const
  })
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0]} ${p[1]}`).join(' ')
  const area =
    line + ` L ${points[points.length - 1][0]} ${plotBottom} L ${points[0][0]} ${plotBottom} Z`
  return { line, area, points }
}

export function toAreaPath(data: number[], w: number, h: number, pad: number) {
  const innerW = w - pad * 2
  const innerH = h - pad * 2
  const pts = data.map((v, i) => ({
    x: pad + (i / (data.length - 1)) * innerW,
    y: pad + innerH - (v / 100) * innerH,
  }))
  const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')
  const area = `${line} L ${pts[pts.length - 1].x} ${h - pad} L ${pts[0].x} ${h - pad} Z`
  return { line, area }
}
