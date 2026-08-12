import { BadgeCheck, ChevronLeft, Clock, Gauge, Heart, Info, Sparkles } from 'lucide-react'
import { useMemo } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Button } from '../components/Button'
import { HeartButton } from '../components/HeartButton'
import { ServicePhoto } from '../components/ServicePhoto'
import { DIFFICULTY_LABELS, getServiceById, getServicesByCategory } from '../data/services'
import { durationLabel, formatBRL } from '../utils/format'

export function ServiceDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const service = useMemo(() => getServiceById(id), [id])

  if (!service) {
    return (
      <div className="center" style={{ flexDirection: 'column', gap: 12, padding: '60px 0' }}>
        <Info size={40} style={{ color: 'var(--ink-300)' }} />
        <p className="text-muted">Serviço não encontrado.</p>
        <Button variant="soft" onClick={() => navigate('/services')}>
          Ver serviços
        </Button>
      </div>
    )
  }

  const related = getServicesByCategory(service.category).filter((s) => s.id !== service.id)

  return (
    <div>
      <div className="detail-hero">
        <button aria-label="Voltar" className="detail-hero__back" onClick={() => navigate(-1)}>
          <ChevronLeft size={20} />
        </button>
        <div className="detail-hero__heart">
          <HeartButton serviceId={service.id} serviceName={service.name} />
        </div>
        <ServicePhoto
          src={service.image}
          alt={service.name}
          category={service.category}
          eager
          className="detail-hero__photo"
          objectPosition="center 32%"
        />
        <div className="detail-hero__shade" aria-hidden="true" />
      </div>

      <div className="row-between mt-4" style={{ alignItems: 'flex-start' }}>
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: 20 }}>{service.name}</h1>
          {service.popular && (
            <span className="badge badge-confirmed mt-1">
              <Sparkles size={12} />
              Favorito das clientes
            </span>
          )}
        </div>
        <div style={{ textAlign: 'right' }}>
          <p style={{ fontSize: 22, fontWeight: 700 }} className="text-gradient">
            {formatBRL(service.price)}
          </p>
          <p className="row text-tiny text-muted" style={{ gap: 4, justifyContent: 'flex-end' }}>
            <Clock size={12} />
            {durationLabel(service.durationMinutes)}
          </p>
        </div>
      </div>

      <p className="mt-3" style={{ fontSize: 14, color: 'var(--ink-500)', lineHeight: 1.7 }}>
        {service.description}
      </p>

      <h2 className="section-head__title" style={{ marginTop: 24 }}>
        Informações importantes
      </h2>
      <div className="info-list mt-3">
        <div className="info-item">
          <span className="info-item__icon">
            <Clock size={16} />
          </span>
          <div>
            <strong>Duração estimada</strong>
            <p className="text-small text-muted">{durationLabel(service.durationMinutes)} de atendimento dedicado para você.</p>
          </div>
        </div>
        <div className="info-item">
          <span className="info-item__icon">
            <Gauge size={16} />
          </span>
          <div>
            <strong>Nível de dificuldade: {DIFFICULTY_LABELS[service.difficulty].label}</strong>
            <p className="text-small text-muted">{DIFFICULTY_LABELS[service.difficulty].hint}</p>
          </div>
        </div>
        {service.highlights.map((h) => (
          <div key={h} className="info-item">
            <span className="info-item__icon">
              <BadgeCheck size={16} />
            </span>
            <div>
              <strong>{h}</strong>
            </div>
          </div>
        ))}
      </div>

      <h2 className="section-head__title" style={{ marginTop: 24 }}>
        Galeria
      </h2>
      <div className="gallery-row mt-3">
        {service.galleryImages.map((img, i) => (
          <ServicePhoto
            key={img + String(i)}
            src={img}
            alt={`${service.name} — foto ${i + 1}`}
            category={service.category}
            width={92}
            height={92}
            className="gallery-item"
          />
        ))}
      </div>

      {related.length > 0 && (
        <>
          <h2 className="section-head__title" style={{ marginTop: 24 }}>
            Você também pode gostar
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }} className="mt-3">
            {related.slice(0, 2).map((s) => (
              <Link key={s.id} to={`/services/${s.id}`} className="service-card">
                <div className="service-card__art">
                  <ServicePhoto src={s.image} alt={s.name} category={s.category} width={74} height={74} />
                </div>
                <div className="service-card__body">
                  <p className="service-card__name">{s.name}</p>
                  <p className="service-card__desc">{s.shortDescription}</p>
                  <span className="service-card__price">{formatBRL(s.price)}</span>
                </div>
                <span className="row" style={{ gap: 8 }}>
                  <Heart size={17} style={{ color: 'var(--ink-300)' }} />
                </span>
              </Link>
            ))}
          </div>
        </>
      )}

      <div className="sticky-cta">
        <div>
          <p style={{ fontSize: 13, fontWeight: 700 }} className="text-gradient">
            {formatBRL(service.price)}
          </p>
          <p className="text-tiny text-muted">{durationLabel(service.durationMinutes)}</p>
        </div>
        <Button className="btn-block" onClick={() => navigate(`/book?service=${service.id}`)}>
          <Heart size={16} fill="currentColor" strokeWidth={0} />
          Agendar este serviço
        </Button>
      </div>
    </div>
  )
}