import { useCallback, useEffect, useState } from 'react'
import { storage } from '../services/storage'

export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => storage.get(key, initial))

  useEffect(() => {
    storage.set(key, value)
  }, [key, value])

  const reset = useCallback(() => setValue(initial), [initial])

  return [value, setValue, reset] as const
}
