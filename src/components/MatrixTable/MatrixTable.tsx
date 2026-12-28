import { useState } from 'react'
import { useMatrix } from '../../hooks/useMatrix.ts'
import type { CellId } from '../../types/matrix.ts'
import { calculatePercentile } from '../../utils/calculatePercentile.ts'
import { findNearestCells } from '../../utils/findNearestCells.ts'
import styles from './MatrixTable.module.css'

export function MatrixTable() {
  const { state, dispatch } = useMatrix()
  const { matrix, columns, nearestCount } = state
  const [activeId, setActiveId] = useState<CellId | null>(null)

  if (!matrix.length || !columns) return null

  const nearest = findNearestCells(matrix, activeId, nearestCount)

  return (
    <div className={styles.wrapper} tabIndex={0}>
      <table>
        <tbody>
          {matrix.map(row => {
            const sum = row.reduce((total, cell) => total + cell.amount, 0)

            return (
              <tr key={row[0].id}>
                {row.map(cell => (
                  <td key={cell.id} className={styles.cell}>
                    <button
                      type="button"
                      className={nearest.has(cell.id) ? styles.nearest : undefined}
                      onMouseEnter={() => setActiveId(cell.id)}
                      onMouseLeave={() => setActiveId(null)}
                      onFocus={() => setActiveId(cell.id)}
                      onBlur={() => setActiveId(null)}
                      onClick={() => dispatch({ type: 'INCREMENT_CELL', id: cell.id })}
                    >
                      {cell.amount}
                    </button>
                  </td>
                ))}
                <td>{sum}</td>
              </tr>
            )
          })}
        </tbody>
        <tfoot>
          <tr>
            {matrix[0].map((cell, index) => (
              <td key={cell.id}>
                {calculatePercentile(matrix.map(row => row[index].amount))}
              </td>
            ))}
            <td />
          </tr>
        </tfoot>
      </table>
    </div>
  )
}
