'use client'

import { useState } from 'react'
import BackButton from '../../components/ui/BackButton'
import SemesterNavigator from '../../components/grades/SemesterNavigator'
import GradesTable from '../../components/grades/GradesTable'
import { getGradesForSemester } from '../../lib/data/grades'
import styles from '../../styles/grades.module.css'

export default function GradesPage() {
  const [currentSemester, setCurrentSemester] = useState(4)
  const grades = getGradesForSemester(currentSemester)

  const changeSemester = (direction: number) => {
    const newSemester = currentSemester + direction
    if (newSemester >= 1 && newSemester <= 8) {
      setCurrentSemester(newSemester)
    }
  }

  return (
    <>
      <BackButton />
      <div className={styles.wrapper}>
        <SemesterNavigator
          currentSemester={currentSemester}
          onPrev={() => changeSemester(-1)}
          onNext={() => changeSemester(1)}
        />
        <GradesTable grades={grades} />
      </div>
    </>
  )
}