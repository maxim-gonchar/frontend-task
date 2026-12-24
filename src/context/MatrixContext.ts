import { createContext, type Dispatch } from 'react'
import type { MatrixAction, MatrixState } from '../types/matrix.ts'

type MatrixContextValue = {
  state: MatrixState
  dispatch: Dispatch<MatrixAction>
}

export const MatrixContext = createContext<MatrixContextValue | null>(null)
