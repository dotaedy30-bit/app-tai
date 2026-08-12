import type { ReactNode } from 'react'

export type BadgeStatus = 'confirmed' | 'completed' | 'cancelled'

export interface BadgeProps {
  status: BadgeStatus
  children: ReactNode
}

export function Badge({ status, children }: BadgeProps) {
  return <span className={`badge badge-${status}`}>{children}</span>
}