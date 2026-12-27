import type { CellValue, MatrixAction, MatrixState } from '../types/matrix.ts'
import { getMaxNearestCount, MAX_DIMENSION } from '../utils/matrixLimits.ts'

export const initialMatrixState: MatrixState = {
  matrix: [],
  columns: 0,
  nearestCount: 0,
  nextCellId: 1,
}

function createRow(values: CellValue[], firstId: number) {
  return values.map((amount, index) => ({ id: firstId + index, amount }))
}

function clampNearestCount(count: number, rows: number, columns: number) {
  if (!Number.isInteger(count)) return 0
  return Math.max(0, Math.min(count, getMaxNearestCount(rows, columns)))
}

export function matrixReducer(state: MatrixState, action: MatrixAction): MatrixState {
  const { matrix, columns, nearestCount, nextCellId } = state

  switch (action.type) {
    case 'GENERATE_MATRIX': {
      const { values, columns: width } = action
      if (
        !Number.isInteger(width) || width < 0 || width > MAX_DIMENSION ||
        values.length > MAX_DIMENSION || values.some(row => row.length !== width)
      ) return state

      return {
        matrix: values.map((row, index) => createRow(row, nextCellId + index * width)),
        columns: width,
        nearestCount: clampNearestCount(action.nearestCount, values.length, width),
        nextCellId: nextCellId + values.length * width,
      }
    }

    case 'INCREMENT_CELL': {
      const rowIndex = matrix.findIndex(row => row.some(cell => cell.id === action.id))
      if (rowIndex === -1) return state

      const updatedRow = matrix[rowIndex].map(cell =>
        cell.id === action.id ? { ...cell, amount: cell.amount + 1 } : cell,
      )
      return { ...state, matrix: matrix.with(rowIndex, updatedRow) }
    }

    case 'ADD_ROW': {
      if (matrix.length >= MAX_DIMENSION || action.values.length !== columns) return state
      return {
        ...state,
        matrix: [...matrix, createRow(action.values, nextCellId)],
        nextCellId: nextCellId + columns,
      }
    }

    case 'REMOVE_ROW': {
      const rows = matrix.filter((_, index) => index !== action.rowIndex)
      if (rows.length === matrix.length) return state
      return {
        ...state,
        matrix: rows,
        nearestCount: clampNearestCount(nearestCount, rows.length, columns),
      }
    }

    case 'SET_NEAREST_COUNT':
      return {
        ...state,
        nearestCount: clampNearestCount(action.nearestCount, matrix.length, columns),
      }
  }
}
