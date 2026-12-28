import { useState } from 'react'
import { useMatrix } from '../../hooks/useMatrix.ts'
import type { CellId } from '../../types/matrix.ts'
import { calculatePercentile } from '../../utils/calculatePercentile.ts'
import { findNearestCells } from '../../utils/findNearestCells.ts'
import styles from './MatrixTable.module.css'

export function MatrixTable() {
  const { state, dispatch } = useMatrix()
  const { matrix, nearestCount } = state
  const [active, setActive] = useState<{ type: 'cell' | 'sum'; id: CellId } | null>(null)

  if (!matrix.length) return null

  const nearest = findNearestCells(matrix, active?.type === 'cell' ? active.id : null, nearestCount)

  return (
    <div className={styles.wrapper} tabIndex={0}>
      <table>
        <tbody>
          {matrix.map((row, rowIndex) => {
            const rowId = row[0]?.id ?? rowIndex
            const sum = row.reduce((total, cell) => total + cell.amount, 0)
            const showPercent = active?.type === 'sum' && active.id === rowId
            const max = showPercent ? Math.max(...row.map(cell => cell.amount)) : 0

            return (
              <tr key={rowId}>
                <td>
                  <button
                    type="button"
                    aria-label={`Remove row ${rowIndex + 1}`}
                    onClick={() => dispatch({ type: 'REMOVE_ROW', rowIndex })}
                  >
                    Remove
                  </button>
                </td>
                {row.map(cell => (
                  <td key={cell.id} className={styles.cell}>
                    <button
                      type="button"
                      className={nearest.has(cell.id) ? styles.nearest : undefined}
                      onMouseEnter={() => setActive({ type: 'cell', id: cell.id })}
                      onMouseLeave={() => setActive(null)}
                      onFocus={() => setActive({ type: 'cell', id: cell.id })}
                      onBlur={() => setActive(null)}
                      onClick={() => dispatch({ type: 'INCREMENT_CELL', id: cell.id })}
                    >
                      {showPercent ? (
                        <>
                          <svg aria-hidden="true" className={styles.fill}>
                            <rect width={`${cell.amount / max * 100}%`} height="100%" />
                          </svg>
                          {Number((cell.amount / sum * 100).toFixed(2))}%
                        </>
                      ) : cell.amount}
                    </button>
                  </td>
                ))}
                <td
                  tabIndex={0}
                  onMouseEnter={() => setActive({ type: 'sum', id: rowId })}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive({ type: 'sum', id: rowId })}
                  onBlur={() => setActive(null)}
                >
                  {sum}
                </td>
              </tr>
            )
          })}
        </tbody>
        <tfoot>
          <tr>
            <td />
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
