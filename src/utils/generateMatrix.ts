import type { CellValue } from '../types/matrix.ts'

export function generateRow(columns: number): CellValue[] {
  return Array.from({ length: columns }, () => Math.floor(Math.random() * 900) + 100)
}

export function generateMatrix(rows: number, columns: number): CellValue[][] {
  return Array.from({ length: rows }, () => generateRow(columns))
}
