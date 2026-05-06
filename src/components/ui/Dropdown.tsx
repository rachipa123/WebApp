'use client'

import { useEffect, useRef, useState } from 'react'
import styles from '@/styles/components/Dropdown.module.css'

interface DropdownProps {
  isOpen: boolean
  items: any[]
  searchValue: string
  onSearchChange: (value: string) => void
  onItemClick: (item: any) => void
}

export default function Dropdown({
  isOpen,
  items,
  searchValue,
  onSearchChange,
  onItemClick
}: DropdownProps) {

  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  const highlightText = (text: string) => {
    if (!searchValue) return text

    const regex = new RegExp(`(${searchValue})`, 'gi')
    return text.replace(regex, '<span class="highlight">$1</span>')
  }

  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(searchValue.toLowerCase())
  )

  return (
    <div className={`${styles.dropdown} ${isOpen ? styles.active : ''}`}>
      
      <input
        ref={inputRef}
        className={styles.search}
        placeholder="Поиск..."
        value={searchValue}
        onChange={(e) => onSearchChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && filteredItems.length > 0) {
            onItemClick(filteredItems[0])
          }
        }}
      />

      {filteredItems.map((item, index) => (
        <div
          key={index}
          className={styles.item}
          onClick={() => onItemClick(item)}
          dangerouslySetInnerHTML={{
            __html: highlightText(item.name)
          }}
        />
      ))}

    </div>
  )
}