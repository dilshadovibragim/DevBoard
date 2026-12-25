import { createContext, useContext, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { STORAGE_KEYS } from '../utils/constants.js'
import { isValidSettings } from '../utils/validators.js'

const SettingsContext = createContext(null)

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useLocalStorage(STORAGE_KEYS.settings, { reduceMotion: false }, isValidSettings)
  const value = useMemo(
    () => ({
      settings,
      setReduceMotion: (reduceMotion) => setSettings((previous) => ({ ...previous, reduceMotion })),
    }),
    [settings, setSettings],
  )
  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
}

export function useSettings() {
  const context = useContext(SettingsContext)
  if (!context) throw new Error('useSettings must be used inside SettingsProvider')
  return context
}
