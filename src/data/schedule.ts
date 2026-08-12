/**
 * Configuração centralizada dos horários de funcionamento.
 * Alterar aqui reflete em todo o aplicativo (calendário, horários, textos).
 */

export interface DaySchedule {
  open: string | null
  close: string | null
  /** Horários exatos (usado quando o intervalo não é contínuo). */
  explicitSlots?: string[]
}

export const DAYS_OF_WEEK = [
  'domingo',
  'segunda',
  'terça',
  'quarta',
  'quinta',
  'sexta',
  'sábado',
] as const

export type WeekDay = (typeof DAYS_OF_WEEK)[number]

export const WEEK_SCHEDULE: Record<WeekDay, DaySchedule> = {
  domingo: { open: '08:30', close: '18:30', explicitSlots: ['08:30', '14:30', '18:30'] },
  segunda: { open: '14:30', close: '18:30' },
  terça: { open: '14:30', close: '18:30' },
  quarta: { open: '14:30', close: '18:30' },
  quinta: { open: '14:30', close: '18:30' },
  sexta: { open: '14:30', close: '18:30' },
  sábado: { open: '08:30', close: '18:30' },
}

/** Passo, em minutos, entre os horários disponíveis. */
export const SLOT_STEP_MINUTES = 60

/** Horários que podem ficar "indisponíveis" na demonstração. */
export const DEMO_UNAVAILABLE_RATIO = 0.25

/** Quantos dias para frente o calendário permite agendar. */
export const MAX_BOOKING_DAYS = 60

/** Dias da semana em que o estúdio não abre. */
export const CLOSED_DAYS: WeekDay[] = []
