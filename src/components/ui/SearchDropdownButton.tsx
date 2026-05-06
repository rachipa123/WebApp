'use client'

import { KeyboardEvent, useEffect, useMemo, useRef } from 'react'
import styles from '@/styles/components/SearchDropdownButton.module.css'

type SearchItem = {
  id: number | string
  name: string
}

interface SearchDropdownButtonProps {
  label: string
  items: SearchItem[]
  searchValue: string
  isOpen: boolean
  onToggle: () => void
  onClose: () => void
  onSearchChange: (value: string) => void
  onItemClick: (item: SearchItem) => void
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export default function SearchDropdownButton({
  label,
  items,
  searchValue,
  isOpen,
  onToggle,
  onClose,
  onSearchChange,
  onItemClick,
}: SearchDropdownButtonProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!isOpen) {
      return
    }

    inputRef.current?.focus()

    const handleClickOutside = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        onClose()
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isOpen, onClose])

  const filteredItems = useMemo(() => {
    return items.filter((item) =>
      item.name.toLowerCase().includes(searchValue.toLowerCase())
    )
  }, [items, searchValue])

  const renderHighlightedText = (text: string) => {
    if (!searchValue.trim()) {
      return text
    }

    const regex = new RegExp(`(${escapeRegExp(searchValue)})`, 'gi')
    const parts = text.split(regex)

    return parts.map((part, index) => {
      if (part.toLowerCase() === searchValue.toLowerCase()) {
        return (
          <span key={`${part}-${index}`} className={styles.highlight}>
            {part}
          </span>
        )
      }

      return <span key={`${part}-${index}`}>{part}</span>
    })
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter' && filteredItems.length > 0) {
      onItemClick(filteredItems[0])
    }
  }

  return (
    <div ref={rootRef} className={styles.searchBlock}>
      <button
        type="button"
        className={`${styles.button} ${isOpen ? styles.searching : ''}`}
        onClick={onToggle}
      >
        <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M10 2a8 8 0 105.293 14.293l4.207 4.207 1.414-1.414-4.207-4.207A8 8 0 0010 2zm0 2a6 6 0 110 12 6 6 0 010-12z" />
        </svg>

        <span className={styles.buttonText}>{label}</span>

        <input
          ref={inputRef}
          type="text"
          className={styles.hiddenInput}
          value={searchValue}
          placeholder=""
          onClick={(event) => event.stopPropagation()}
          onChange={(event) => onSearchChange(event.target.value)}
          onKeyDown={handleKeyDown}
        />
      </button>

      <div className={`${styles.dropdown} ${isOpen ? styles.active : ''}`}>
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className={styles.dropdownItem}
            onClick={() => onItemClick(item)}
          >
            {renderHighlightedText(item.name)}
          </div>
        ))}
      </div>
    </div>
  )
}
