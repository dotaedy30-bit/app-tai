import { useCallback, useState } from 'react'
import { profileService, type Profile } from '../services/api'

export function useProfile() {
  const [profile, setProfile] = useState<Profile>(profileService.get())
  const [saving, setSaving] = useState(false)

  const save = useCallback(async (next: Profile) => {
    setSaving(true)
    try {
      const result = await profileService.save(next)
      setProfile(result.data)
      return result.data
    } finally {
      setSaving(false)
    }
  }, [])

  return { profile, save, saving }
}
