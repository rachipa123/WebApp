'use client'

import { useState, useEffect } from 'react'
import BackButton from '@/components/ui/BackButton'
import WeekNavigator from '@/components/schedule/WeekNavigator'
import WeekDays from '@/components/schedule/WeekDays'
import ScheduleCard from '@/components/schedule/ScheduleCard'
import { getScheduleForDate, getWeekRange } from '@/lib/data/schedule'
import { groups } from '@/lib/data/groups'
import styles from '@/styles/schedule.module.css'

type SchedulePageProps = {
  searchParams: Promise<{ group?: string }>
}

export default function SchedulePage({ searchParams }: SchedulePageProps) {
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null)

  useEffect(() => {
    searchParams.then((params) => {
      setSelectedGroupId(params.group ?? null)
    })
  }, [searchParams])

  const selectedGroup = groups.find((group) => String(group.id) === selectedGroupId)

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
  const schedule = selectedDate ? getScheduleForDate(selectedDate) : []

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
        {selectedGroup && (
          <div className={styles.entityTitle}>Группа: {selectedGroup.name}</div>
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
            schedule.map((item, index) => <ScheduleCard key={index} {...item} />)
          )}
        </div>
      </div>
    </>
  )
}