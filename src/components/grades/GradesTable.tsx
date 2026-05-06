import styles from '@/styles/components/GradesTable.module.css'  // исправлено

interface Grade {
  subject: string
  score: string
}

interface GradesTableProps {
  grades: Grade[]
}

export default function GradesTable({ grades }: GradesTableProps) {
  return (
    <div className={styles.table}>
      <div className={styles.tableHeader}>
        <div className={styles.colName}>дисциплина и форма контроля</div>
        <div className={styles.colScore}>текущий итог</div>
      </div>
      
      {grades.length === 0 ? (
        <div className={styles.noGrades}>Нет оценок</div>
      ) : (
        grades.map((grade, index) => (
          <div key={index} className={styles.row}>
            <div className={styles.subject}>{grade.subject}</div>
            <div className={styles.score}>{grade.score}</div>
          </div>
        ))
      )}
    </div>
  )
}