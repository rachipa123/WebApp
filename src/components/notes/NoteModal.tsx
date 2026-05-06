'use client'

import { useEffect, useRef } from 'react'
import styles from '@/styles/components/NoteModal.module.css'  // исправлено

interface Note {
  title: string
  body: string
}

interface NoteModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (title: string, body: string) => void
  initialNote: Note | null
}

export default function NoteModal({ isOpen, onClose, onSave, initialNote }: NoteModalProps) {
  const titleRef = useRef<HTMLInputElement>(null)
  const bodyRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (isOpen && titleRef.current) {
      titleRef.current.focus()
    }
  }, [isOpen])

  const handleSave = () => {
    const title = titleRef.current?.value || ''
    const body = bodyRef.current?.value || ''
    onSave(title, body)
  }

  if (!isOpen) return null

  return (
    <div className={`${styles.modal} ${isOpen ? styles.active : ''}`} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.card}>
          <input
            ref={titleRef}
            type="text"
            className={styles.titleInput}
            defaultValue={initialNote?.title || ''}
            placeholder="Напишите название Вашей заметки"
          />
          <textarea
            ref={bodyRef}
            className={styles.textInput}
            defaultValue={initialNote?.body || ''}
            placeholder="Введите текст"
          />
          <div className={styles.modalButtons}>
            <button className={styles.cancelBtn} onClick={onClose}>Отмена</button>
            <button className={styles.saveBtn} onClick={handleSave}>
              {initialNote ? 'Сохранить' : 'Создать'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}