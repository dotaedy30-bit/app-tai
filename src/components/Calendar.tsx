import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { isOpen, maxBookingDate } from '../services/scheduleService'
import { formatMonthYear, toISODate } from '../utils/format'

interface CalendarProps {
  selectedDate: Date | null
  onSelect: (date: Date) => void
}

const WEEKDAYS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S']

export function Calendar({ selectedDate, onSelect }: CalendarProps) {
  const today = new Date()
  const [view, setView] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1))
  const maxDate = useMemo(() => maxBookingDate(), [])

  useEffect(() => {
    if (selectedDate) {
      setView(new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1))
    }
  }, [selectedDate])

  const canGoPrev = view > new Date(today.getFullYear(), today.getMonth(), 1)
  const canGoNext = view < new Date(maxDate.getFullYear(), maxDate.getMonth(), 1)

  const cells = useMemo(() => {
    const firstWeekday = view.getDay()
    const daysInMonth = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate()
    const list: (Date | null)[] = []
    for (let i = 0; i < firstWeekday; i++) list.push(null)
    for (let d = 1; d <= daysInMonth; d++) list.push(new Date(view.getFullYear(), view.getMonth(), d))
    return list
  }, [view])

  const todayKey = toISODate(today)
  const maxKey = toISODate(maxDate)
  const selectedKey = selectedDate ? toISODate(selectedDate) : null

  return (
    <div className="calendar">
      <div className="calendar__head">
        <button
          aria-label="Mês anterior"
          className="calendar__navbtn"
          disabled={!canGoPrev}
          onClick={() => setView((v) => new Date(v.getFullYear(), v.getMonth() - 1, 1))}
        >
          <ChevronLeft size={17} />
        </button>
        <p className="calendar__title">{formatMonthYear(view)}</p>
        <button
          aria-label="Próximo mês"
          className="calendar__navbtn"
          disabled={!canGoNext}
          onClick={() => setView((v) => new Date(v.getFullYear(), v.getMonth() + 1, 1))}
        >
          <ChevronRight size={17} />
        </button>
      </div>
      <div className="calendar__grid">
        {WEEKDAYS.map((d, i) => (
          <span key={i} className="calendar__weekday">
            {d}
          </span>
        ))}
        {cells.map((date, i) => {
          if (!date) return <span key={`e-${i}`} />
          const key = toISODate(date)
          const closed = !isOpen(date)
          const off = key < todayKey || key > maxKey
          const disabled = closed || off
          const selected = key === selectedKey
          const isToday = key === todayKey
          return (
            <button
              key={key}
              disabled={disabled}
              onClick={() => onSelect(date)}
              className={[
                'calendar__day',
                disabled ? 'calendar__day--off' : '',
                closed ? 'calendar__day--closed' : '',
                selected ? 'calendar__day--selected' : '',
                isToday && !selected ? 'calendar__day--today' : '',
              ]
                .filter(Boolean)
                .join(' ')}
            >
              {date.getDate()}
            </button>
          )
        })}
      </div>
      <div className="calendar__legend">
        <span className="row" style={{ gap: 6 }}>
          <i style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--purple-400)' }} /> disponível
        </span>
        <span className="row" style={{ gap: 6 }}>
          <i style={{ width: 10, height: 10, borderRadius: '50%', background: '#c9c2d2' }} /> indisponível
        </span>
      </div>
    </div>
  )
}
