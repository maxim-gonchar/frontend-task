export const MAX_DIMENSION = 100

export function getMaxNearestCount(rows: number, columns: number) {
  return Math.max(0, rows * columns - 1)
}
