'use client'

import styles from '@/styles/grades.module.css'

type Props = {
  currentSemester: number
  onPrev: () => void
  onNext: () => void
}

export default function SemesterNavigator({ currentSemester, onPrev, onNext }: Props) {
  return (
    <div className={styles.topPanel}>
      <div className={styles.nav}>
        <button className={styles.arrow} onClick={onPrev}>
          &lt;
        </button>

        <button className={styles.arrow} onClick={onNext}>
          &gt;
        </button>
      </div>

      <div className={styles.semester}>
        текущий семестр ({currentSemester})
      </div>
    </div>
  )
}