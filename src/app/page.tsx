'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Button from '../components/ui/Button'
import SearchDropdownButton from '../components/ui/SearchDropdownButton'
import { teachers } from '../lib/data/teachers'
import { groups } from '../lib/data/groups'
import styles from '@/styles/page.module.css'

export default function HomePage() {
  const router = useRouter()
  const [activeSearch, setActiveSearch] = useState<'teacher' | 'group' | null>(null)
  const [teacherSearch, setTeacherSearch] = useState('')
  const [groupSearch, setGroupSearch] = useState('')

  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).Telegram?.WebApp) {
      const tg = (window as any).Telegram.WebApp
      tg.expand()
      tg.ready()
    }
  }, [])

  return (
    <div className={styles.container}>
      <SearchDropdownButton
        label="👨‍🏫 Расписание преподавателя"
        items={teachers}
        searchValue={teacherSearch}
        isOpen={activeSearch === 'teacher'}
        onToggle={() => setActiveSearch(activeSearch === 'teacher' ? null : 'teacher')}
        onClose={() => setActiveSearch(null)}
        onSearchChange={setTeacherSearch}
        onItemClick={(teacher) => {
          setActiveSearch(null)
          router.push(`/teacher/${teacher.id}`)
        }}
      />

      <SearchDropdownButton
        label="👥 Расписание группы"
        items={groups}
        searchValue={groupSearch}
        isOpen={activeSearch === 'group'}
        onToggle={() => setActiveSearch(activeSearch === 'group' ? null : 'group')}
        onClose={() => setActiveSearch(null)}
        onSearchChange={setGroupSearch}
        onItemClick={(group) => {
          setActiveSearch(null)
          router.push(`/schedule?group=${group.id}`)
        }}
      />

      <Button variant="primary" onClick={() => router.push('/grades')}>
        📊 Просмотр оценок
      </Button>

      <Button variant="primary" onClick={() => router.push('/notes')}>
        📝 Меню заметок
      </Button>
    </div>
  )
}
