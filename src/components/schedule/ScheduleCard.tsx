'use client'

import styles from '@/styles/components/ScheduleCard.module.css'

type Props = {
  time: string
  type: string
  typeClass: string
  title: string
  teacher: string
  location: string
}

export default function ScheduleCard({
  time,
  type,
  typeClass,
  title,
  teacher,
  location
}: Props) {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <div className={styles.time}>{time}</div>

        <div className={`${styles.type} ${styles[typeClass]}`}>
          {type}
        </div>
      </div>

      <div className={styles.chip}>{title}</div>
      <div className={styles.chip}>{teacher}</div>
      <div className={`${styles.chip} ${styles.location}`}>
        {location}
      </div>
    </div>
  )
}