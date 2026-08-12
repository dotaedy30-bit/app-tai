import { DAYS_OF_WEEK, WEEK_SCHEDULE, SLOT_STEP_MINUTES, DEMO_UNAVAILABLE_RATIO, MAX_BOOKING_DAYS, type WeekDay } from '../data/schedule'
import { seededNumber } from '../utils/format'

/**
 * Regras de disponibilidade. Centralizadas aqui para,
 * no futuro, serem substituídas por consultas à agenda real (backend).
 */

export function daySchedule(date: Date): (typeof WEEK_SCHEDULE)[WeekDay] {
  return WEEK_SCHEDULE[DAYS_OF_WEEK[date.getDay()]]
}

export function isOpen(date: Date): boolean {
  return daySchedule(date).open !== null
}

function minutesToTime(total: number): string {
  const h = Math.floor(total / 60)
  const m = total % 60
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}

/** Horários disponíveis para uma data, segundo a configuração centralizada. */
export function getSlotsForDate(date: Date): string[] {
  const schedule = daySchedule(date)
  if (schedule.open === null || schedule.close === null) return []

  if (schedule.explicitSlots) return [...schedule.explicitSlots]

  const [oh, om] = schedule.open.split(':').map(Number)
  const [ch, cm] = schedule.close.split(':').map(Number)
  const start = (oh ?? 0) * 60 + (om ?? 0)
  const end = (ch ?? 0) * 60 + (cm ?? 0)

  const slots: string[] = []
  for (let t = start; t <= end; t += SLOT_STEP_MINUTES) {
    slots.push(minutesToTime(t))
  }
  return slots
}

/** Horário já passou? (data de hoje + horário no passado) */
export function isSlotInPast(date: Date, time: string): boolean {
  const now = new Date()
  const todayKey = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  if (date.getTime() < todayKey.getTime()) return true
  if (date.getTime() > todayKey.getTime()) return false
  const [h, m] = time.split(':').map(Number)
  return (h ?? 0) * 60 + (m ?? 0) <= now.getHours() * 60 + now.getMinutes()
}

/** Indisponibilidade simulada (determinística) para a demonstração. */
function isDemoUnavailable(date: Date, time: string): boolean {
  const iso = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`
  return seededNumber(iso, time) % 100 < DEMO_UNAVAILABLE_RATIO * 100
}

export function isSlotAvailable(date: Date, time: string): boolean {
  if (isSlotInPast(date, time)) return false
  return !isDemoUnavailable(date, time)
}

export function getAvailableSlots(date: Date): { time: string; available: boolean }[] {
  return getSlotsForDate(date).map((time) => ({ time, available: isSlotAvailable(date, time) }))
}

/** Primeira data aberta a partir de hoje (inclusive) dentro do limite. */
export function firstOpenDate(from = new Date()): Date | null {
  for (let i = 0; i < MAX_BOOKING_DAYS; i++) {
    const candidate = new Date(from.getFullYear(), from.getMonth(), from.getDate() + i)
    if (isOpen(candidate)) return candidate
  }
  return null
}

/** Próximo horário livre para uma data (para sugestões rápidas). */
export function firstAvailableSlot(date: Date): string | null {
  if (!isOpen(date)) return null
  return getAvailableSlots(date).find((s) => s.available)?.time ?? null
}

export function maxBookingDate(): Date {
  const now = new Date()
  return new Date(now.getFullYear(), now.getMonth(), now.getDate() + MAX_BOOKING_DAYS)
}
