import { createContext, ReactNode, useCallback, useEffect, useMemo, useState } from "react"
import { useAuth } from "@/hooks/useAuth"
import { getSettings, saveSettings } from "../services/settings.service"
import { DEFAULT_SETTINGS, ReminderSettings } from "@/types/settings"

type SettingsContextType = {
  settings: ReminderSettings
  loading: boolean
  error: string | null
  save: (newSettings: ReminderSettings) => Promise<void>
}

export const SettingsContext = createContext<SettingsContextType>({
  settings: DEFAULT_SETTINGS,
  loading: false,
  error: null,
  save: async () => {},
})

export const SettingsProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth()
  const [settings, setSettings] = useState<ReminderSettings>(DEFAULT_SETTINGS)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Load the settings when someone logs in, reset them when they log out
  useEffect(() => {
    if (!user) {
      setSettings(DEFAULT_SETTINGS)
      return
    }

    const loadSettings = async () => {
      setLoading(true)
      setError(null)
      try {
        setSettings(await getSettings(user.uid))
      } catch {
        setError("Couldn't load your reminder settings")
      } finally {
        setLoading(false)
      }
    }

    loadSettings()
  }, [user])

  const save = useCallback(
    async (newSettings: ReminderSettings) => {
      if (!user) throw new Error("User not authenticated.")
      await saveSettings(user.uid, newSettings)
      setSettings(newSettings)
    },
    [user]
  )

  const value = useMemo(
    () => ({ settings, loading, error, save }),
    [settings, loading, error, save]
  )

  return (
    <SettingsContext.Provider value={value}>
        {children}
    </SettingsContext.Provider>

  )
}