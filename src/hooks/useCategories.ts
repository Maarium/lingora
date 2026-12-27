
import { useSyncExternalStore } from 'react'

const KEY = 'lingora-categories'
const defaults = ['living', 'bedroom', 'dining']

let cachedRaw: string | null | undefined
let cachedCategories: string[] = defaults

export function getCategories(): string[] {
  const raw = localStorage.getItem(KEY)

  if (raw === cachedRaw) return cachedCategories

  cachedRaw = raw

  try {
    const saved = JSON.parse(raw || '[]')
    cachedCategories = [...new Set<string>([
      ...defaults,
      ...(Array.isArray(saved)
        ? saved.filter((item): item is string => typeof item === 'string')
        : [])
    ])]
  } catch {
    cachedCategories = defaults
  }

  return cachedCategories
}

function subscribe(callback: () => void) {
  window.addEventListener('storage', callback)
  window.addEventListener('categories-updated', callback)

  return () => {
    window.removeEventListener('storage', callback)
    window.removeEventListener('categories-updated', callback)
  }
}

export function useCategories() {
  return useSyncExternalStore(subscribe, getCategories, getCategories)
}

export function getCategoryLabel(category: string): string {
  const labels: Record<string, string> = {
    living: 'Living Room',
    bedroom: 'Bedroom',
    dining: 'Dining Room',
  }

  return labels[category] || category
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, char => char.toUpperCase())
}
