import { MatrixForm } from './components/MatrixForm/MatrixForm.tsx'
import { MatrixTable } from './components/MatrixTable/MatrixTable.tsx'
import styles from './App.module.css'

export default function App() {
  return (
    <main className={styles.container}>
      <h1>Matrix generator</h1>
      <MatrixForm />
      <MatrixTable />
    </main>
  )
}
