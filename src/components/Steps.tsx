import type { ReactNode } from 'react'

export function Steps({ steps, current }: { steps: string[]; current: number }) {
  return (
    <div className="steps">
      {steps.map((label, i) => {
        const done = i < current
        const active = i === current
        return (
          <div key={label} className="steps__item">
            <div className="steps__bar">
              <i style={{ width: done ? '100%' : active ? '55%' : '0%' }} />
            </div>
            <span className={`steps__label ${active ? 'steps__label--active' : ''}`}>{label}</span>
          </div>
        )
      })}
    </div>
  )
}

export function StepTitle({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <div className="row" style={{ gap: 10, marginBottom: 14 }}>
      <span
        className="center"
        style={{
          width: 40,
          height: 40,
          borderRadius: 14,
          background: 'var(--grad-soft)',
          color: 'var(--purple-600)',
        }}
      >
        {icon}
      </span>
      <div>
        <p style={{ fontSize: 17, fontWeight: 600, lineHeight: 1.3 }}>{children}</p>
      </div>
    </div>
  )
}