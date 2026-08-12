import { useCallback, useEffect, useState } from 'react'
import { favoritesService } from '../services/api'
import { STORAGE_KEYS } from '../services/storage'

export const FAVORITES_EVENT = STORAGE_KEYS.favorites + ':changed'

export function notifyFavoritesChanged() {
  window.dispatchEvent(new Event(FAVORITES_EVENT))
}

export function useFavorites() {
  const [ids, setIds] = useState<string[]>(favoritesService.list())

  useEffect(() => {
    const sync = () => setIds(favoritesService.list())
    window.addEventListener(FAVORITES_EVENT, sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener(FAVORITES_EVENT, sync)
      window.removeEventListener('storage', sync)
    }
  }, [])

  const isFavorite = useCallback((id: string) => ids.includes(id), [ids])

  const toggle = useCallback(async (serviceId: string) => {
    const result = await favoritesService.toggle(serviceId)
    setIds(favoritesService.list())
    notifyFavoritesChanged()
    return result.data
  }, [])

  return { ids, isFavorite, toggle }
}
