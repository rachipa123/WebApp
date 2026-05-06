'use client'

import styles from '@/styles/schedule.module.css'

type Props = {
  weekRange: string
  onPrev: () => void
  onNext: () => void
}

export default function WeekNavigator({
  weekRange,
  onPrev,
  onNext
}: Props) {
  return (
    <div className={styles.topBar}>
      <div className={styles.navButtons}>
        <button
          className={styles.navBtn}
          onClick={onPrev}
        >
          &lt;
        </button>

        <button
          className={styles.navBtn}
          onClick={onNext}
        >
          &gt;
        </button>
      </div>

      <div className={styles.dateRange}>
        {weekRange}
      </div>
    </div>
  )
}