'use client'

import { ReactNode } from 'react'
import styles from '@/styles/components/Button.module.css'  // исправлено

interface ButtonProps {
  children: ReactNode
  onClick?: () => void
  variant?: 'primary' | 'secondary'
  icon?: string
  isSearching?: boolean
  className?: string
}

export default function Button({ 
  children, 
  onClick, 
  variant = 'primary',
  icon,
  isSearching,
  className = ''
}: ButtonProps) {
  return (
    <button 
      className={`${styles.button} ${styles[variant]} ${isSearching ? styles.searching : ''} ${className}`}
      onClick={onClick}
    >
      {icon === 'search' && (
        <svg className={styles.icon} viewBox="0 0 24 24">
          <path d="M10 2a8 8 0 105.293 14.293l4.207 4.207 1.414-1.414-4.207-4.207A8 8 0 0010 2zm0 2a6 6 0 110 12 6 6 0 010-12z"/>
        </svg>
      )}
      <span>{children}</span>
    </button>
  )
}