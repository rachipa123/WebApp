'use client'

import styles from '@/styles/schedule.module.css'

type Props = {
  days: Date[]
  selectedIndex: number
  onSelect: (index: number) => void
}

const dayNames = [
  'ПН',
  'ВТ',
  'СР',
  'ЧТ',
  'ПТ',
  'СБ',
  'ВС'
]

export default function WeekDays({
  days,
  selectedIndex,
  onSelect
}: Props) {
  return (
    <div className={styles.week}>
      {days.map((day, index) => (
        <div
          key={index}
          className={`${styles.day} ${
            selectedIndex === index
              ? styles.active
              : ''
          }`}
          onClick={() => onSelect(index)}
        >
          {dayNames[index]}
          <span>{day.getDate()}</span>
        </div>
      ))}
    </div>
  )
}