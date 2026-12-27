export function calculatePercentile(values: number[]) {
  if (!values.length) return null

  const sorted = values.toSorted((a, b) => a - b)
  const position = (sorted.length - 1) * 0.6
  const lower = Math.floor(position)
  const upper = Math.ceil(position)
  const value = sorted[lower] + (sorted[upper] - sorted[lower]) * (position - lower)

  return Math.round(value * 10) / 10
}
