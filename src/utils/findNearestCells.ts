import type { CellId, Matrix } from '../types/matrix.ts'

export function findNearestCells(matrix: Matrix, activeId: CellId | null, count: number) {
  if (activeId === null || count <= 0) return new Set<CellId>()

  const cells = matrix.flat()
  const active = cells.find(cell => cell.id === activeId)
  if (!active) return new Set<CellId>()

  const ids = cells
    .filter(cell => cell.id !== activeId)
    .sort((a, b) => Math.abs(a.amount - active.amount) - Math.abs(b.amount - active.amount))
    .slice(0, count)
    .map(cell => cell.id)

  return new Set(ids)
}
