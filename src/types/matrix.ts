export type CellId = number
export type CellValue = number

export type Cell = {
  id: CellId
  amount: CellValue
}

export type Matrix = Cell[][]

export type MatrixState = {
  matrix: Matrix
  columns: number
  nearestCount: number
  nextCellId: CellId
}

export type MatrixAction =
  | { type: 'GENERATE_MATRIX'; values: CellValue[][]; columns: number; nearestCount: number }
  | { type: 'INCREMENT_CELL'; id: CellId }
  | { type: 'ADD_ROW'; values: CellValue[] }
  | { type: 'REMOVE_ROW'; rowIndex: number }
  | { type: 'SET_NEAREST_COUNT'; nearestCount: number }
