import { ExternalLink, MapPin, Navigation } from 'lucide-react'
import { ButtonLink } from '../components/Button'
import { BRAND } from '../data/branding'

export function Location() {
  return (
    <div>
      <div className="map-card">
        <div className="map-card__roads" aria-hidden="true">
          <svg width="100%" height="100%" viewBox="0 0 400 190" preserveAspectRatio="none">
            <g stroke="rgba(167,139,250,0.35)" strokeWidth="2" fill="none">
              <path d="M-10 60 C 90 40, 180 90, 410 55" />
              <path d="M-10 130 C 120 110, 260 150, 410 120" />
              <path d="M80 -10 C 70 60, 110 130, 60 200" />
              <path d="M240 -10 C 230 60, 270 130, 220 200" />
              <path d="M340 -10 C 330 60, 370 130, 320 200" />
            </g>
          </svg>
        </div>
        <div className="map-card__ring" />
        <div className="center map-card__pin" style={{ width: 84, height: 84, borderRadius: '50%', background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(6px)' }}>
          <MapPin size={38} strokeWidth={2.2} />
        </div>
      </div>

      <div className="contact-card mt-4">
        <p style={{ fontSize: 17, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center' }}>
          <Navigation size={18} style={{ color: 'var(--purple-600)' }} />
          Endereço do estúdio
        </p>
        <p className="text-muted" style={{ lineHeight: 1.7 }}>
          {BRAND.address}
        </p>
        <p className="text-small" style={{ fontWeight: 600, color: 'var(--purple-600)' }}>
          {BRAND.city}
        </p>
        <ButtonLink variant="primary" block href={BRAND.mapsUrl} target="_blank" rel="noopener noreferrer">
          <ExternalLink size={16} />
          Abrir no mapa
        </ButtonLink>
        <p className="text-tiny text-muted">
          Ao lado do Centro de Convivência Ledi Isabel — fácil de encontrar!
        </p>
      </div>
    </div>
  )
}