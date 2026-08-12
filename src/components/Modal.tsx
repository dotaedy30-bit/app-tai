import type { ReactNode } from 'react'
import { useEffect } from 'react'
import { X } from 'lucide-react'

interface ModalProps {
  open: boolean
  onClose: () => void
  title?: string
  children: ReactNode
  /** impede fechar pelo backdrop/clique fora */
  dismissable?: boolean
}

export function Modal({ open, onClose, title, children, dismissable = true }: ModalProps) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && dismissable) onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose, dismissable])

  if (!open) return null

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(e) => {
        if (dismissable && e.target === e.currentTarget) onClose()
      }}
    >
      <div className="modal-sheet" role="dialog" aria-modal="true" aria-label={title}>
        <div className="modal-sheet__handle" />
        {(title || dismissable) && (
          <div className="row-between" style={{ marginBottom: 12 }}>
            {title ? (
              <h3 style={{ fontSize: 16.5 }}>{title}</h3>
            ) : (
              <span />
            )}
            {dismissable && (
              <button
                aria-label="Fechar"
                onClick={onClose}
                className="center"
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  background: 'var(--purple-100)',
                  color: 'var(--purple-600)',
                }}
              >
                <X size={17} />
              </button>
            )}
          </div>
        )}
        {children}
      </div>
    </div>
  )
}
