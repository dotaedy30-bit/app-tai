import { storage, STORAGE_KEYS } from './storage'
import { SERVICES, type Service } from '../data/services'

/**
 * Camada de serviços. Hoje persiste em localStorage;
 * no futuro será trocada por chamadas reais à API (Supabase/PostgreSQL).
 */

export interface ApiResult<T> {
  data: T
  error?: string
}

function simulateLatency<T>(data: T, ms = 450): Promise<ApiResult<T>> {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ data }), ms)
  })
}

/* ------------------------------ Favoritos ------------------------------ */

export const favoritesService = {
  list(): string[] {
    return storage.get<string[]>(STORAGE_KEYS.favorites, [])
  },
  isFavorite(serviceId: string): boolean {
    return this.list().includes(serviceId)
  },
  async toggle(serviceId: string): Promise<ApiResult<boolean>> {
    const current = this.list()
    const exists = current.includes(serviceId)
    const next = exists ? current.filter((id) => id !== serviceId) : [...current, serviceId]
    storage.set(STORAGE_KEYS.favorites, next)
    return simulateLatency(!exists)
  },
  async listServices(): Promise<ApiResult<Service[]>> {
    const ids = this.list()
    const services = SERVICES.filter((s) => ids.includes(s.id))
    return simulateLatency(services, 350)
  },
}

/* ------------------------------ Agendamentos --------------------------- */

export type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled'

export interface Appointment {
  id: string
  serviceId: string
  serviceName: string
  image: string
  price: number
  date: string
  time: string
  clientName: string
  status: AppointmentStatus
  createdAt: string
}

export const appointmentsService = {
  list(): Appointment[] {
    const items = storage.get<Appointment[]>(STORAGE_KEYS.appointments, [])
    return items.sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))
  },
  async create(input: Omit<Appointment, 'id' | 'status' | 'createdAt'>): Promise<ApiResult<Appointment>> {
    const appointment: Appointment = {
      ...input,
      id: crypto.randomUUID(),
      status: 'pending',
      createdAt: new Date().toISOString(),
    }
    const current = this.list()
    storage.set(STORAGE_KEYS.appointments, [...current, appointment])
    return simulateLatency(appointment, 900)
  },
  async cancel(id: string): Promise<ApiResult<Appointment>> {
    const current = this.list()
    const next = current.map((a) => (a.id === id ? { ...a, status: 'cancelled' as const } : a))
    storage.set(STORAGE_KEYS.appointments, next)
    const found = next.find((a) => a.id === id)
    return simulateLatency(found as Appointment, 500)
  },
}

/* ------------------------------ Perfil --------------------------------- */

export interface Profile {
  name: string
  phone: string
  whatsapp: string
  birthDate: string
  email: string
  avatar?: string
}

export const DEFAULT_PROFILE: Profile = {
  name: 'Cliente',
  phone: '',
  whatsapp: '',
  birthDate: '',
  email: '',
}

export const profileService = {
  get(): Profile {
    return { ...DEFAULT_PROFILE, ...storage.get<Partial<Profile>>(STORAGE_KEYS.profile, {}) }
  },
  async save(profile: Profile): Promise<ApiResult<Profile>> {
    storage.set(STORAGE_KEYS.profile, profile)
    return simulateLatency(profile, 400)
  },
}
