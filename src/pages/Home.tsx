import { ArrowRight, CalendarClock } from 'lucide-react'
import { useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, ButtonLink } from '../components/Button'
import { Carousel } from '../components/Carousel'
import { LogoMark } from '../components/Logo'
import { PromoCard } from '../components/PromoCard'
import { CategoryIcon } from '../components/icons'
import { BRAND } from '../data/branding'
import { CATEGORIES, PROMO } from '../data/services'
import { formatBRL, formatDayWeek, toISODate } from '../utils/format'
import { useAppointments } from '../hooks/useAppointments'



const CAROUSEL_SLIDES = [
  { img: '/imagem/carrossel-home/slide-01.webp' },
  { img: '/imagem/carrossel-home/slide-02.webp' },
  { img: '/imagem/carrossel-home/slide-03.webp' },
  { img: '/imagem/carrossel-home/slide-04.webp' },
  { img: '/imagem/carrossel-home/slide-05.webp' },
]



export function Home() {
  const navigate = useNavigate()
  const { appointments } = useAppointments()

  const nextAppointment = useMemo(() => {
    const today = new Date()
    const nowTime = `${String(today.getHours()).padStart(2, '0')}:${String(today.getMinutes()).padStart(2, '0')}`
    const todayKey = toISODate(today)
    return appointments
      .filter(
        (a) =>
          (a.status === 'confirmed' || a.status === 'pending') && (a.date > todayKey || (a.date === todayKey && a.time > nowTime)),
      )
      .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))[0]
  }, [appointments])

  return (
    <div>
      {/* Identidade visual — logo grande em destaque */}
      <div className="home-hero">
        <LogoMark size={220} />
        <p className="home-hero__tagline script">{BRAND.tagline}</p>
        <span className="home-hero__divider" />
      </div>

      <Carousel
        autoPlayMs={4000}
        slides={CAROUSEL_SLIDES.map((s, i) => (
          <Link key={i} to="/services" className="carousel__slide" style={{ display: 'block', height: 224, position: 'relative' }}>
            <img 
              src={s.img} 
              alt={`Serviços ${i + 1}`} 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
              loading={i === 0 ? "eager" : "lazy"} 
              fetchPriority={i === 0 ? "high" : "auto"} 
            />
          </Link>
        ))}
      />

      <div className="section-head">
        <h2 className="section-head__title">Nossos serviços</h2>
        <Link to="/services" className="section-head__link">
          Ver todos
          <ArrowRight size={14} />
        </Link>
      </div>

      <div className="cat-scroll">
        {CATEGORIES.map((cat) => (
          <Link key={cat.id} to={`/services?cat=${cat.id}`} className="cat-card">
            <span className={`cat-card__icon ${cat.art}`}>
              <CategoryIcon category={cat.id} size={22} strokeWidth={2} />
            </span>
            <span className="cat-card__label">{cat.name}</span>
          </Link>
        ))}
      </div>

      <div className="section-head">
        <h2 className="section-head__title">{PROMO.title}</h2>
        <span
          className="badge badge-promo"
          style={{ background: 'var(--pink-100)', color: 'var(--purple-600)' }}
        >
          Semana atual
        </span>
      </div>

      <PromoCard
        badge={PROMO.badge}
        title="Esmaltação em gel + reconstrução"
        serviceName={PROMO.serviceName}
        price={formatBRL(PROMO.price)}
        note="Aproveite antes que acabe!"
        action={
          <Button size="sm" onClick={() => navigate(`/book?service=esmaltacao-reconstrucao-pe`)}>
            Agendar
            <ArrowRight size={15} />
          </Button>
        }
      />

      {nextAppointment && (
        <>
          <div className="section-head">
            <h2 className="section-head__title">Próximo agendamento</h2>
            <Link to="/appointments" className="section-head__link">
              Ver todos
              <ArrowRight size={14} />
            </Link>
          </div>
          <button
            className="next-appt"
            onClick={() => navigate('/appointments')}
            style={{ width: '100%', textAlign: 'left' }}
          >
            <span className="next-appt__date">
              <CalendarClock size={22} />
            </span>
            <span style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontSize: 14.5, fontWeight: 600, color: 'var(--ink-900)' }}>{nextAppointment.serviceName}</p>
              <p className="text-small text-muted" style={{ marginTop: 2 }}>
                {formatDayWeek(new Date(`${nextAppointment.date}T00:00:00`))} · {nextAppointment.time} ·{' '}
                {formatBRL(nextAppointment.price)}
              </p>
            </span>
            <span className={`badge badge-${nextAppointment.status === 'pending' ? 'confirmed' : 'confirmed'}`}>
              {nextAppointment.status === 'pending' ? 'Aguardando' : 'Confirmado'}
            </span>
          </button>
        </>
      )}

      <div className="section-head">
        <h2 className="section-head__title">Atendimento</h2>
      </div>
      <div className="gradient-card card" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <p className="text-small text-muted" style={{ fontSize: 13 }}>
          {BRAND.addressShort} · {BRAND.city}
        </p>
        <div className="row" style={{ gap: 10, flexWrap: 'wrap' }}>
          <ButtonLink
            variant="soft"
            size="sm"
            href={`https://wa.me/${BRAND.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ellipsis"
          >
            WhatsApp {BRAND.whatsappDisplay}
          </ButtonLink>
          <Link to="more/localizacao" style={{ marginLeft: 'auto' }}>
            <Button variant="ghost" size="sm">
              Ver local
              <ArrowRight size={15} />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}