import { Clock, Heart, MapPin } from 'lucide-react'
import { ButtonLink } from '../components/Button'
import { InstagramIcon, WhatsAppIcon } from '../components/icons'
import { BRAND, whatsappLink, OPENING_HOURS_LABEL } from '../data/branding'

export function Contact() {
  return (
    <div>
      <div className="hero-mini">
        <Heart
          size={72}
          strokeWidth={1.2}
          style={{ position: 'absolute', right: 18, bottom: -10, opacity: 0.28, color: '#fff' }}
        />
        <p className="script" style={{ fontSize: 22 }}>
          Fale com a gente
        </p>
        <p style={{ fontSize: 17, fontWeight: 600, marginTop: 4 }}>Estamos prontas para cuidar de você</p>
        <p style={{ fontSize: 13, opacity: 0.92, marginTop: 8, maxWidth: 280, lineHeight: 1.6 }}>
          Tire dúvidas, confira disponibilidade ou fale direto com a Tai pelo WhatsApp ou Instagram.
        </p>
      </div>

      <div className="contact-card mt-5">
        <span
          className="center shine-icon shine-icon--whatsapp"
          style={{
            width: 64,
            height: 64,
            borderRadius: '50%',
            background: 'var(--grad-brand)',
            color: '#fff',
            boxShadow: 'var(--shadow-float)',
          }}
        >
          <WhatsAppIcon size={28} />
        </span>
        <div>
          <p style={{ fontSize: 18, fontWeight: 700 }}>{BRAND.whatsappDisplay}</p>
          <p className="text-small text-muted">Atendimento direto pelo WhatsApp</p>
        </div>
        <ButtonLink
          variant="primary"
          block
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon size={17} />
          Falar pelo WhatsApp
        </ButtonLink>
      </div>

      <div className="contact-card mt-4">
        <span
          className="center shine-icon shine-icon--instagram"
          style={{
            width: 64,
            height: 64,
            borderRadius: '50%',
            background: 'var(--grad-pink)',
            color: '#fff',
            boxShadow: 'var(--shadow-float)',
          }}
        >
          <InstagramIcon size={28} />
        </span>
        <div>
          <p style={{ fontSize: 18, fontWeight: 700 }}>{BRAND.instagramHandle}</p>
          <p className="text-small text-muted">Siga e veja os trabalhos do estúdio</p>
        </div>
        <ButtonLink
          variant="soft"
          block
          href={BRAND.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <InstagramIcon size={17} />
          Ver Instagram
        </ButtonLink>
      </div>

      <div className="gradient-card card mt-4" style={{ padding: 20 }}>
        <p className="row" style={{ gap: 8, fontSize: 14.5, fontWeight: 600 }}>
          <Clock size={16} style={{ color: 'var(--purple-600)' }} />
          Horários de funcionamento
        </p>
        <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
          {OPENING_HOURS_LABEL.map((h) => (
            <p key={h} className="text-small text-muted">
              {h}
            </p>
          ))}
        </div>
      </div>

      <div className="contact-card mt-4">
        <span
          className="center shine-icon shine-icon--map"
          style={{
            width: 64,
            height: 64,
            borderRadius: '50%',
            background: 'var(--grad-soft)',
            color: 'var(--purple-600)',
            boxShadow: 'var(--shadow-float)',
          }}
        >
          <MapPin size={26} />
        </span>
        <div>
          <p style={{ fontSize: 15, fontWeight: 700 }}>Onde estamos</p>
          <p className="text-small text-muted" style={{ marginTop: 4, lineHeight: 1.6 }}>
            {BRAND.address}
          </p>
        </div>
        <ButtonLink variant="outline" block href={BRAND.mapsUrl} target="_blank" rel="noopener noreferrer">
          <MapPin size={16} />
          Abrir no mapa
        </ButtonLink>
      </div>
    </div>
  )
}