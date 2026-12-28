import { useState, type FormEvent } from 'react'
import { useMatrix } from '../../hooks/useMatrix.ts'
import { generateMatrix, generateRow } from '../../utils/generateMatrix.ts'
import { getMaxNearestCount, MAX_DIMENSION } from '../../utils/matrixLimits.ts'
import styles from './MatrixForm.module.css'

export function MatrixForm() {
  const { state, dispatch } = useMatrix()
  const [draft, setDraft] = useState<{ rows?: string; columns?: string; nearest?: string }>({})
  const values = {
    rows: String(state.matrix.length),
    columns: String(state.columns),
    nearest: String(state.nearestCount),
    ...draft,
  }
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
    setDraft({})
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
            onChange={event => setDraft({ ...draft, [name]: event.target.value })}
          />
        </label>
      ))}
      <button type="submit">Generate matrix</button>
      {(state.columns > 0 || state.matrix.length > 0) && (
        <button
          type="button"
          disabled={state.matrix.length >= MAX_DIMENSION}
          onClick={() => dispatch({ type: 'ADD_ROW', values: generateRow(state.columns) })}
        >
          Add row
        </button>
      )}
    </form>
  )
}
