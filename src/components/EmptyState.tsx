import type { ComponentType, ReactNode } from 'react'
import { Button } from './Button'

interface EmptyStateProps {
  icon: ComponentType<{ size?: number; strokeWidth?: number }>
  title: string
  text?: string
  actionLabel?: string
  onAction?: () => void
  children?: ReactNode
}

export function EmptyState({ icon: Icon, title, text, actionLabel, onAction, children }: EmptyStateProps) {
  return (
    <div className="empty">
      <div className="empty__art">
        <Icon size={38} strokeWidth={1.6} />
      </div>
      <p className="empty__title">{title}</p>
      {text && <p className="empty__text">{text}</p>}
      {actionLabel && onAction && (
        <div className="empty__action">
          <Button variant="primary" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      )}
      {children}
    </div>
  )
}
