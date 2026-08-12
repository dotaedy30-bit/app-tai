import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { ToastContext, type ToastType } from '../hooks/useToast'

interface ToastItem {
  id: number
  message: string
  type: ToastType
  leaving: boolean
}

let counter = 0

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([])
  const timers = useRef<Map<number, ReturnType<typeof setTimeout>>>(new Map())

  const dismiss = useCallback((id: number) => {
    setItems((prev) => prev.map((t) => (t.id === id ? { ...t, leaving: true } : t)))
    const timer = timers.current.get(id)
    if (timer) clearTimeout(timer)
    timers.current.delete(id)
    setTimeout(() => {
      setItems((prev) => prev.filter((t) => t.id !== id))
    }, 250)
  }, [])

  const toast = useCallback(
    (message: string, type: ToastType = 'success') => {
      counter += 1
      const id = counter
      setItems((prev) => [...prev.slice(-2), { id, message, type, leaving: false }])
      const timer = setTimeout(() => dismiss(id), 3200)
      timers.current.set(id, timer)
    },
    [dismiss],
  )

  useEffect(() => {
    const map = timers.current
    return () => {
      map.forEach((t) => clearTimeout(t))
      map.clear()
    }
  }, [])

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div className="toast-viewport" aria-live="polite">
        {items.map((item) => (
          <div key={item.id} className={`toast toast--${item.type} ${item.leaving ? 'toast--leaving' : ''}`}>
            <span className="toast__icon">
              {item.type === 'error' ? (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M15 9l-6 6M9 9l6 6" />
                </svg>
              ) : (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              )}
            </span>
            {item.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}