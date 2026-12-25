import { useEffect, useState } from 'react'

/**
 * useState that is mirrored to localStorage.
 * Invalid or corrupted stored data is ignored and replaced by `initialValue`.
 * LocalStorage is plain, unencrypted browser storage: do not keep secrets in it.
 */
export function useLocalStorage(key, initialValue, validate = () => true) {
  const [value, setValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(key)
      if (raw !== null) {
        const parsed = JSON.parse(raw)
        if (validate(parsed)) return parsed
      }
    } catch {
      /* unreadable storage: fall back to the initial value */
    }
    return initialValue
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      /* storage full or blocked: the app keeps working in memory */
    }
  }, [key, value])

  return [value, setValue]
}
