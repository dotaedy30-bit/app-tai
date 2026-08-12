const PREFIX = 'tai.'

export const STORAGE_KEYS = {
  profile: PREFIX + 'profile',
  favorites: PREFIX + 'favorites',
  appointments: PREFIX + 'appointments',
  seeded: PREFIX + 'seeded-v1',
  splashSeen: PREFIX + 'splash-seen',
}

export const storage = {
  get<T>(key: string, fallback: T): T {
    try {
      const raw = window.localStorage.getItem(key)
      if (raw === null) return fallback
      return JSON.parse(raw) as T
    } catch {
      return fallback
    }
  },
  set<T>(key: string, value: T): void {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      /* storage indisponível — ignora */
    }
  },
  remove(key: string): void {
    try {
      window.localStorage.removeItem(key)
    } catch {
      /* noop */
    }
  },
}
