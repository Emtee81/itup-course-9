import { useSyncExternalStore } from 'react'

const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  window.addEventListener('storage', listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', listener)
  }
}

export function useStoredValue<T extends string>(
  key: string,
  options: readonly T[],
): T {
  const read = () => {
    const saved = localStorage.getItem(key)
    return options.find((option) => option === saved) ?? options[0]
  }
  return useSyncExternalStore(subscribe, read, () => options[0])
}

export function setStoredValue(key: string, value: string) {
  localStorage.setItem(key, value)
  listeners.forEach((listener) => listener())
}