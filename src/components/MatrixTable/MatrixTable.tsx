import { useMatrix } from '../../hooks/useMatrix.ts'
import { calculatePercentile } from '../../utils/calculatePercentile.ts'
import styles from './MatrixTable.module.css'

export function MatrixTable() {
  const { state: { matrix, columns }, dispatch } = useMatrix()

  if (!matrix.length || !columns) return null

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
