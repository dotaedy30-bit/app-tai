import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle,
  Clock,
  Heart,
  PartyPopper,
  Sparkles,
  Tag,
  UserRound,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Button } from '../components/Button'
import { Calendar } from '../components/Calendar'
import { ServicePhoto } from '../components/ServicePhoto'
import { Steps, StepTitle } from '../components/Steps'
import { SERVICES } from '../data/services'
import { useProfile } from '../hooks/useProfile'
import { useToast } from '../hooks/useToast'
import { appointmentsService } from '../services/api'
import { getAvailableSlots, isOpen } from '../services/scheduleService'
import { formatBRL, formatDateLong, formatDayWeek, toISODate } from '../utils/format'
import { whatsappLink } from '../data/branding'

const STEPS = ['Serviço', 'Data', 'Horário', 'Confirmação']

const CONFETTI = [
  { left: '12%', color: '#F472B6', delay: '0s' },
  { left: '26%', color: '#A78BFA', delay: '0.25s' },
  { left: '42%', color: '#F9A8D4', delay: '0.1s' },
  { left: '58%', color: '#8B5CF6', delay: '0.4s' },
  { left: '74%', color: '#EC4899', delay: '0.2s' },
  { left: '88%', color: '#C4B5FD', delay: '0.5s' },
]

export function Booking() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const { toast } = useToast()
  const { profile } = useProfile()

  const initialService = useMemo(() => {
    const id = params.get('service')
    return SERVICES.find((s) => s.id === id) ?? null
  }, [params])

  const [step, setStep] = useState(0)
  const [service, setService] = useState<(typeof SERVICES)[number] | null>(initialService)
  const [date, setDate] = useState<Date | null>(null)
  const [time, setTime] = useState<string | null>(null)
  const [clientName, setClientName] = useState(profile.name)
  const [confirming, setConfirming] = useState(false)

  const slots = useMemo(() => (date ? getAvailableSlots(date) : []), [date])
  const availableCount = slots.filter((s) => s.available).length

  const canNext =
    (step === 0 && !!service) ||
    (step === 1 && !!date && isOpen(date)) ||
    (step === 2 && !!time) ||
    (step === 3 && !!service && !!date && !!time && clientName.trim().length >= 2)

  const next = () => {
    if (!canNext) {
      toast('Escolha uma opção para continuar', 'error')
      return
    }
    setStep((s) => Math.min(s + 1, 3))
  }

  const back = () => {
    if (step === 0) {
      navigate(-1)
      return
    }
    setStep((s) => s - 1)
  }

  const confirm = async () => {
    if (!service || !date || !time) return
    setConfirming(true)
    try {
      await appointmentsService.create({
        serviceId: service.id,
        serviceName: service.name,
        image: service.image,
        price: service.price,
        date: toISODate(date),
        time,
        clientName: clientName.trim(),
      })
      
      const msg = `Olá, Thai! 💜

Fiz um agendamento pelo aplicativo *Thai Montessi Estúdio* e gostaria de confirmar a disponibilidade.

*Cliente:* ${clientName.trim()}
*Serviço:* ${service.name}
*Data:* ${formatDateLong(date)}
*Horário:* ${time}
*Duração aproximada:* ${Math.floor(service.durationMinutes / 60)}h${service.durationMinutes % 60 === 0 ? '' : `${service.durationMinutes % 60}`}
*Valor:* ${formatBRL(service.price)}

*Esse horário está disponível?*`

      const link = whatsappLink(msg)
      window.open(link, '_blank', 'noopener,noreferrer')

      setStep(4)
    } catch {
      toast('Não foi possível concluir o agendamento. Tente novamente.', 'error')
    } finally {
      setConfirming(false)
    }
  }

  /* ---------- Sucesso ---------- */
  if (step === 4 && service && date && time) {
    return (
      <div style={{ position: 'relative' }}>
        {CONFETTI.map((c, i) => (
          <i
            key={i}
            className="confetti"
            style={{ left: c.left, background: c.color, animationDelay: c.delay }}
          />
        ))}
        <div className="success-screen">
          <div className="success-ring">
            <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6L9 17l-5-5" />
            </svg>
          </div>
          <h1 style={{ fontSize: 21 }}>Solicitação de agendamento enviada!</h1>
          <p className="text-muted text-small" style={{ maxWidth: 300 }}>
            Aguarde a confirmação da Thai pelo WhatsApp. Esperamos por você em{' '}
            <strong style={{ color: 'var(--purple-600)' }}>
              {formatDayWeek(date)} às {time}
            </strong>
            . Os dados foram salvos nos seus agendamentos.
          </p>
          <div className="gradient-card card" style={{ padding: 16, width: '100%', maxWidth: 340, marginTop: 10, textAlign: 'left' }}>
            <p className="text-small" style={{ fontWeight: 700 }}>{service.name}</p>
            <p className="text-tiny text-muted">{formatDateLong(date)} · {time}</p>
            <p className="text-small" style={{ fontWeight: 700, marginTop: 6 }}>
              <span className="text-gradient">{formatBRL(service.price)}</span>
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, width: '100%', maxWidth: 340, marginTop: 10 }}>
            <Button block onClick={() => navigate('/appointments')}>
              Ver meus agendamentos
            </Button>
            <Button variant="soft" block onClick={() => navigate('/home')}>
              Voltar ao início
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div>
      <Steps steps={STEPS} current={step} />

      {step === 0 && (
        <>
          <StepTitle icon={<Sparkles size={19} />}>Escolha o serviço</StepTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {SERVICES.map((s) => {
              const selected = service?.id === s.id
              return (
                <button
                  key={s.id}
                  className={`book-service-item ${selected ? 'book-service-item--selected' : ''}`}
                  onClick={() => setService(s)}
                >
                  <div style={{ width: 58, height: 58, flexShrink: 0, borderRadius: 14, overflow: 'hidden' }}>
                    <ServicePhoto src={s.image} alt={s.name} category={s.category} width={58} height={58} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 13.5, fontWeight: 600 }}>{s.name}</p>
                    <p className="text-tiny text-muted" style={{ margin: '2px 0 4px' }}>{s.shortDescription}</p>
                    <p style={{ fontSize: 13, fontWeight: 700 }} className="text-gradient">
                      {formatBRL(s.price)}
                    </p>
                  </div>
                  <span className="book-service-item__check">
                    <Check size={14} strokeWidth={3} />
                  </span>
                </button>
              )
            })}
          </div>
        </>
      )}

      {step === 1 && (
        <>
          <StepTitle icon={<CalendarDays size={18} />}>Escolha a data</StepTitle>
          <Calendar selectedDate={date} onSelect={setDate} />
          {date && isOpen(date) && (
            <p className="text-small text-muted mt-3" style={{ textAlign: 'center' }}>
              <strong style={{ color: 'var(--purple-600)' }}>{formatDayWeek(date)}</strong> ·{' '}
              {availableCount} horário{availableCount === 1 ? '' : 's'} disponível
              {availableCount === 1 ? '' : 'is'}
            </p>
          )}
        </>
      )}

      {step === 2 && (
        <>
          <StepTitle icon={<Clock size={18} />}>
            Escolha o horário{date ? ` · ${formatDayWeek(date)}` : ''}
          </StepTitle>
          {!date ? (
            <p className="text-muted text-small">Selecione uma data antes de escolher o horário.</p>
          ) : slots.length === 0 ? (
            <p className="text-muted text-small">
              {isOpen(date)
                ? 'Nenhum horário disponível neste dia.'
                : 'O estúdio não abre neste dia. Escolha outra data.'}
            </p>
          ) : (
            <>
              <div className="slots">
                {slots.map((slot) => (
                  <button
                    key={slot.time}
                    disabled={!slot.available}
                    className={`slot ${time === slot.time ? 'slot--selected' : ''}`}
                    onClick={() => setTime(slot.time)}
                  >
                    {slot.time}
                  </button>
                ))}
              </div>
              <p className="text-tiny text-muted mt-3">
                Horários riscados já foram ocupados ou não estão mais disponíveis.
              </p>
            </>
          )}
        </>
      )}

      {step === 3 && service && date && time && (
        <>
          <StepTitle icon={<CheckCircle size={18} />}>Confirme seu agendamento</StepTitle>
          <div className="summary-card">
            <div className="row" style={{ gap: 12, paddingBottom: 14 }}>
              <div style={{ width: 58, height: 58, borderRadius: 14, overflow: 'hidden', flexShrink: 0 }}>
                <ServicePhoto src={service.image} alt={service.name} category={service.category} width={58} height={58} />
              </div>
              <div>
                <p style={{ fontWeight: 600, fontSize: 14.5 }}>{service.name}</p>
                <p className="text-tiny text-muted">{service.shortDescription}</p>
              </div>
            </div>
            <div className="summary-row">
              <span className="summary-row__label">
                <Tag size={15} /> Valor
              </span>
              <span className="summary-row__value">{formatBRL(service.price)}</span>
            </div>
            <div className="summary-row">
              <span className="summary-row__label">
                <CalendarDays size={15} /> Data
              </span>
              <span className="summary-row__value">{formatDateLong(date)}</span>
            </div>
            <div className="summary-row">
              <span className="summary-row__label">
                <Clock size={15} /> Horário
              </span>
              <span className="summary-row__value">{time}</span>
            </div>
            <div className="summary-row">
              <span className="summary-row__label">
                <Heart size={15} /> Duração
              </span>
              <span className="summary-row__value">
                {Math.floor(service.durationMinutes / 60)}h{service.durationMinutes % 60 === 0 ? '' : `${service.durationMinutes % 60}`} aprox.
              </span>
            </div>
          </div>

          {profile.name && profile.name.trim().length > 1 ? (
            <div style={{ marginTop: 16 }}>
              <p className="text-small text-muted">Cliente</p>
              <div className="row" style={{ gap: 10, marginTop: 4 }}>
                <UserRound size={16} style={{ color: 'var(--ink-400)' }} />
                <p style={{ fontWeight: 600, fontSize: 15 }}>{profile.name}</p>
              </div>
            </div>
          ) : (
            <div style={{ marginTop: 16 }}>
              <label className="field__label" htmlFor="client-name">
                Nome da cliente
              </label>
              <div className="field__input row" style={{ gap: 10 }}>
                <UserRound size={16} style={{ color: 'var(--ink-300)' }} />
                <input
                  id="client-name"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Como devemos te chamar?"
                  style={{ padding: 0 }}
                />
              </div>
            </div>
          )}
        </>
      )}

      <div className="row" style={{ gap: 10, marginTop: 22 }}>
        {step > 0 && (
          <Button variant="outline" size="lg" onClick={back} style={{ flex: 1 }}>
            <ArrowLeft size={17} />
            Voltar
          </Button>
        )}
        {step < 3 ? (
          <Button size="lg" block={step === 0} style={{ flex: step > 0 ? 2 : undefined }} onClick={next}>
            Continuar
            <ArrowRight size={17} />
          </Button>
        ) : (
          <Button
            size="lg"
            block
            disabled={!canNext || confirming}
            onClick={confirm}
            style={{ flex: 2 }}
          >
            {confirming ? 'Confirmando...' : 'Confirmar agendamento'}
            {!confirming && <PartyPopper size={17} />}
          </Button>
        )}
      </div>
    </div>
  )
}