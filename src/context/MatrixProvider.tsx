import { useReducer, type ReactNode } from 'react'
import { MatrixContext } from './MatrixContext.ts'
import { initialMatrixState, matrixReducer } from './matrixReducer.ts'

export function MatrixProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(matrixReducer, initialMatrixState)

  return (
    <MatrixContext value={{ state, dispatch }}>
      {children}
    </MatrixContext>
  )
}
