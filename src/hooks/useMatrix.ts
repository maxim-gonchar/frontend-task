import { useContext } from 'react'
import { MatrixContext } from '../context/MatrixContext.ts'

export function useMatrix() {
  const context = useContext(MatrixContext)
  if (context === null) {
    throw new Error('useMatrix must be used inside MatrixProvider')
  }
  return context
}
