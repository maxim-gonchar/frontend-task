import { useState, type FormEvent } from 'react'
import { useMatrix } from '../../hooks/useMatrix.ts'
import { generateMatrix } from '../../utils/generateMatrix.ts'
import { getMaxNearestCount, MAX_DIMENSION } from '../../utils/matrixLimits.ts'
import styles from './MatrixForm.module.css'

export function MatrixForm() {
  const { dispatch } = useMatrix()
  const [values, setValues] = useState({ rows: '0', columns: '0', nearest: '0' })
  const rows = Number(values.rows)
  const columns = Number(values.columns)
  const maxNearest = [rows, columns].every(n => Number.isInteger(n) && n >= 0 && n <= MAX_DIMENSION)
    ? getMaxNearestCount(rows, columns)
    : 0
  const fields = [
    { name: 'rows', label: 'Rows', max: MAX_DIMENSION },
    { name: 'columns', label: 'Columns', max: MAX_DIMENSION },
    { name: 'nearest', label: 'Nearest cells', max: maxNearest },
  ] as const

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    dispatch({
      type: 'GENERATE_MATRIX',
      values: generateMatrix(rows, columns),
      columns,
      nearestCount: Number(values.nearest),
    })
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      {fields.map(({ name, label, max }) => (
        <label className={styles.field} key={name}>
          <span>{label} <small>(0–{max})</small></span>
          <input
            type="number"
            required
            min={0}
            max={max}
            value={values[name]}
            onChange={event => setValues({ ...values, [name]: event.target.value })}
          />
        </label>
      ))}
      <button type="submit">Generate matrix</button>
    </form>
  )
}
