import styles from '@/styles/components/NoteCard.module.css'  // исправлено

interface Note {
  title: string
  body: string
}

interface NoteCardProps {
  note: Note
  onEdit: () => void
  onDelete: () => void
}

export default function NoteCard({ note, onEdit, onDelete }: NoteCardProps) {
  return (
    <div className={styles.noteCard}>
      <div className={styles.noteHeader}>
        <span className={styles.noteTitle}>{note.title}</span>
        <div className={styles.icons}>
          <i className="fa-regular fa-trash-can" onClick={onDelete}></i>
          <i className="fa-regular fa-pen-to-square" onClick={onEdit}></i>
        </div>
      </div>
      <div className={styles.noteBody}>
        {note.body}
      </div>
    </div>
  )
}