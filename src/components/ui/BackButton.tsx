'use client'

import { useRouter } from 'next/navigation'
import styles from '../../styles/components/BackButton.module.css'

interface BackButtonProps {
  onClick?: () => void
}

export default function BackButton({ onClick }: BackButtonProps) {
  const router = useRouter()

  const handleClick = () => {
    if (onClick) {
      onClick()
    } else {
      router.back()
    }
  }

  return (
    <button className={styles.backButton} onClick={handleClick}>
      <svg viewBox="0 0 24 24" className={styles.icon}>
        <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
      </svg>
      <span>Назад</span>
    </button>
  )
}