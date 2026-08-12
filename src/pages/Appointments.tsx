import { CalendarDays, CalendarX2, CheckCircle2, RotateCcw, XCircle } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Badge, type BadgeProps } from '../components/Badge'
import { Button } from '../components/Button'
import { EmptyState } from '../components/EmptyState'
import { Modal } from '../components/Modal'
import { ServicePhoto } from '../components/ServicePhoto'
import { useAppointments } from '../hooks/useAppointments'
import { useToast } from '../hooks/useToast'
import { formatBRL, formatDateTime } from '../utils/format'

type Tab = 'upcoming' | 'completed' | 'cancelled'

const TABS: { id: Tab; label: string; badgeClass: BadgeProps['status'] }[] = [
  { id: 'upcoming', label: 'Próximos', badgeClass: 'confirmed' },
  { id: 'completed', label: 'Concluídos', badgeClass: 'completed' },
  { id: 'cancelled', label: 'Cancelados', badgeClass: 'cancelled' },
]

export function Appointments() {
  const navigate = useNavigate()
  const { appointments, cancel } = useAppointments()
  const { toast } = useToast()
  const [tab, setTab] = useState<Tab>('upcoming')
  const [cancelling, setCancelling] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const grouped = useMemo(() => {
    const today = new Date()
    const todayKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(
      today.getDate(),
    ).padStart(2, '0')}`
    const now = `${String(today.getHours()).padStart(2, '0')}:${String(today.getMinutes()).padStart(2, '0')}`

    return {
      upcoming: appointments
        .filter(
          (a) =>
            (a.status === 'confirmed' || a.status === 'pending') && (a.date > todayKey || (a.date === todayKey && a.time > now)),
        )
        .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)),
      completed: appointments.filter((a) => a.status === 'completed').sort((a, b) => b.date.localeCompare(a.date)),
      cancelled: appointments.filter((a) => a.status === 'cancelled').sort((a, b) => b.date.localeCompare(a.date)),
    }
  }, [appointments])

  const current = grouped[tab]
  const target = cancelling ? appointments.find((a) => a.id === cancelling) : null

  const doCancel = async () => {
    if (!cancelling) return
    setBusy(true)
    try {
      await cancel(cancelling)
      toast('Agendamento cancelado', 'info')
    } finally {
      setBusy(false)
      setCancelling(null)
    }
  }

  const emptyState = (tabId: Tab) => {
    if (tabId === 'upcoming')
      return (
        <EmptyState
          icon={CalendarDays}
          title="Nenhum agendamento próximo"
          text="Quando você agendar um horário, ele aparecerá aqui."
          actionLabel="Agendar horário"
          onAction={() => navigate('/book')}
        />
      )
    if (tabId === 'completed')
      return (
        <EmptyState
          icon={CheckCircle2}
          title="Nada por aqui ainda"
          text="Seus atendimentos concluídos aparecerão nesta lista."
        />
      )
    return (
      <EmptyState
        icon={CalendarX2}
        title="Nenhum cancelamento"
        text="Agendamentos cancelados aparecem aqui por segurança."
      />
    )
  }

  return (
    <div>
      <div className="tabs">
        {TABS.map((t) => (
          <button key={t.id} className={`tab ${tab === t.id ? 'tab--active' : ''}`} onClick={() => setTab(t.id)}>
            {t.label}
            {grouped[t.id].length > 0 && <span className="tab__count">{grouped[t.id].length}</span>}
          </button>
        ))}
      </div>

      {current.length === 0 ? (
        emptyState(tab)
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {current.map((a) => (
            <div key={a.id} className="appt-card">
              <div className="appt-card__art">
                <ServicePhoto
                  src={a.image}
                  alt={a.serviceName}
                  width={62}
                  height={62}
                  objectPosition="center 30%"
                />
              </div>
              <div className="appt-card__body">
                <div className="row-between" style={{ gap: 8 }}>
                  <p style={{ fontSize: 14, fontWeight: 600 }}>{a.serviceName}</p>
                  <Badge status={a.status === 'pending' ? 'confirmed' /* wait, let's use a new color if possible, or same as confirmed */ : a.status === 'confirmed' ? 'confirmed' : a.status === 'completed' ? 'completed' : 'cancelled'}>
                    {a.status === 'pending' ? 'Aguardando confirmação' : a.status === 'confirmed' ? 'Confirmado' : a.status === 'completed' ? 'Concluído' : 'Cancelado'}
                  </Badge>
                </div>
                <p className="text-small text-muted" style={{ marginTop: 3 }}>
                  {formatDateTime(a.date, a.time)} · {formatBRL(a.price)}
                </p>
                <div className="appt-card__actions">
                  {(a.status === 'confirmed' || a.status === 'pending') && (
                    <>
                      <Button variant="danger" size="sm" onClick={() => setCancelling(a.id)}>
                        <XCircle size={14} />
                        Cancelar
                      </Button>
                      <Button variant="soft" size="sm" onClick={() => navigate(`/book?service=${a.serviceId}`)}>
                        <RotateCcw size={14} />
                        Agendar novamente
                      </Button>
                    </>
                  )}
                  {a.status === 'cancelled' && (
                    <Button variant="soft" size="sm" onClick={() => navigate(`/book?service=${a.serviceId}`)}>
                      <RotateCcw size={14} />
                      Agendar novamente
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={!!cancelling} onClose={() => !busy && setCancelling(null)} title="Cancelar agendamento">
        <p className="text-muted text-small" style={{ marginBottom: 18 }}>
          Tem certeza que deseja cancelar o seu{' '}
          <strong style={{ color: 'var(--ink-900)' }}>{target?.serviceName}</strong> de{' '}
          {target ? formatDateTime(target.date, target.time) : ''}?
        </p>
        <div className="row" style={{ gap: 10 }}>
          <Button variant="soft" block onClick={() => setCancelling(null)} disabled={busy}>
            Manter agendamento
          </Button>
          <Button variant="danger" block onClick={doCancel} disabled={busy}>
            {busy ? 'Cancelando...' : 'Sim, cancelar'}
          </Button>
        </div>
      </Modal>
    </div>
  )
}