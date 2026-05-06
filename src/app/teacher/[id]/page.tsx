'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import BackButton from '@/components/ui/BackButton'
import WeekNavigator from '@/components/schedule/WeekNavigator'
import WeekDays from '@/components/schedule/WeekDays'
import ScheduleCard from '@/components/schedule/ScheduleCard'
import { getTeacherSchedule } from '@/lib/data/teacherSchedule'
import { getWeekRange } from '@/lib/data/schedule'
import { teachers } from '@/lib/data/teachers'
import styles from '@/styles/schedule.module.css'

export default function TeacherPage() {
  const params = useParams()
  const selectedTeacherId = Array.isArray(params.id) ? params.id[0] : params.id
  const selectedTeacher = teachers.find(
    (teacher) => String(teacher.id) === String(selectedTeacherId)
  )

  const [currentDate, setCurrentDate] = useState(new Date(2026, 1, 9))
  const [selectedDayIndex, setSelectedDayIndex] = useState(0)
  const [weekDays, setWeekDays] = useState<Date[]>([])

  useEffect(() => {
    const monday = new Date(currentDate)
    const days: Date[] = []

    for (let i = 0; i < 7; i++) {
      const day = new Date(monday)
      day.setDate(monday.getDate() + i)
      days.push(day)
    }

    setWeekDays(days)
  }, [currentDate])

  const weekRange = getWeekRange(currentDate)
  const selectedDate = weekDays[selectedDayIndex]
  const schedule = selectedDate ? getTeacherSchedule(selectedDate) : []

  const changeWeek = (direction: number) => {
    const newDate = new Date(currentDate)
    newDate.setDate(currentDate.getDate() + direction * 7)
    setCurrentDate(newDate)
    setSelectedDayIndex(0)
  }

  return (
    <>
      <BackButton />
      <div className={styles.wrapper}>
        {selectedTeacher && (
          <div className={styles.entityTitle}>Преподаватель: {selectedTeacher.name}</div>
        )}

        <WeekNavigator
          weekRange={weekRange}
          onPrev={() => changeWeek(-1)}
          onNext={() => changeWeek(1)}
        />

        <WeekDays
          days={weekDays}
          selectedIndex={selectedDayIndex}
          onSelect={setSelectedDayIndex}
        />

        <div className={styles.scheduleContainer}>
          {schedule.length === 0 ? (
            <div className={styles.noClasses}>Занятий нет</div>
          ) : (
            schedule.map((item, index) => (
              <ScheduleCard
                key={index}
                time={item.time}
                type={item.type}
                typeClass={item.typeClass}
                title={item.title}
                teacher={item.group}
                location={item.location}
              />
            ))
          )}
        </div>
      </div>
    </>
  )
}
