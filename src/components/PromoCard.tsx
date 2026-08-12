import { Sparkles } from 'lucide-react'
import type { ReactNode } from 'react'

interface PromoCardProps {
  badge: string
  title: string
  serviceName: string
  price: string
  note?: string
  action: ReactNode
}

export function PromoCard({ badge, title, serviceName, price, note, action }: PromoCardProps) {
  return (
    <div className="promo-card">
      <div
        className="art__blob"
        style={{ width: '70%', height: '70%', left: '-14%', top: '-20%', background: '#F9A8D4' }}
      />
      <div
        className="art__blob"
        style={{ width: '55%', height: '55%', right: '-8%', bottom: '-16%', background: '#8B5CF6' }}
      />
      <Sparkles
        className="art__spark"
        size={46}
        strokeWidth={1.6}
        style={{ top: 18, right: 18, color: 'rgba(255,255,255,0.85)' }}
      />
      <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <span className="badge badge-promo" style={{ alignSelf: 'flex-start', background: 'rgba(255,255,255,0.8)' }}>
          {badge}
        </span>
        <p style={{ color: '#fff', fontSize: 13, fontWeight: 500, opacity: 0.9 }}>{title}</p>
        <p style={{ color: '#fff', fontSize: 19, fontWeight: 700, lineHeight: 1.3 }}>{serviceName}</p>
        <div className="row-between" style={{ alignItems: 'flex-end' }}>
          <div>
            <p style={{ color: '#fff', fontSize: 26, fontWeight: 700 }}>{price}</p>
            {note && <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 11.5 }}>{note}</p>}
          </div>
          {action}
        </div>
      </div>
    </div>
  )
}