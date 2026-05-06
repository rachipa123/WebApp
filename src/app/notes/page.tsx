'use client'

import { useState } from 'react'
import BackButton from '@/components/ui/BackButton'
import NoteCard from '@/components/notes/NoteCard'
import NoteModal from '@/components/notes/NoteModal'
import styles from '@/styles/notes.module.css'

type Note = {
  title: string
  body: string
}

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingIndex, setEditingIndex] = useState<number | null>(null)

  const handleSaveNote = (title: string, body: string) => {
    const newNote = { title: title || 'Без названия', body: body || '...' }
    let updatedNotes: Note[]
    
    if (editingIndex !== null) {
      updatedNotes = [...notes]
      updatedNotes[editingIndex] = newNote
    } else {
      updatedNotes = [newNote, ...notes]
    }
    
    setNotes(updatedNotes)
    closeModal()
  }

  const handleDeleteNote = (index: number) => {
    const updatedNotes = notes.filter((_, i) => i !== index)
    setNotes(updatedNotes)
  }

  const handleEditNote = (index: number) => {
    setEditingIndex(index)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setEditingIndex(null)
  }

  return (
    <>
      <BackButton />
      <div className={styles.container}>
        <button 
          className={styles.createBtn}
          onClick={() => {
            setEditingIndex(null)
            setIsModalOpen(true)
          }}
        >
          создать новую заметку
        </button>

        <div className={styles.notesList}>
          {notes.length === 0 ? (
            <div className={styles.emptyNotes}>Нет заметок</div>
          ) : (
            notes.map((note, index) => (
              <NoteCard
                key={index}
                note={note}
                onEdit={() => handleEditNote(index)}
                onDelete={() => handleDeleteNote(index)}
              />
            ))
          )}
        </div>

        <NoteModal
          isOpen={isModalOpen}
          onClose={closeModal}
          onSave={handleSaveNote}
          initialNote={editingIndex !== null ? notes[editingIndex] : null}
        />
      </div>
    </>
  )
}