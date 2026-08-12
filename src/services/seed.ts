import { appointmentsService, type Appointment } from './api'
import { SERVICES } from '../data/services'
import { storage, STORAGE_KEYS } from './storage'
import { firstAvailableSlot, firstOpenDate, isSlotAvailable } from './scheduleService'
import { toISODate } from '../utils/format'

/**
 * Dados de demonstração da primeira execução (apenas quando não há nada salvo).
 * Facilita a demonstração dos históricos. Pode ser removido junto com o backend real.
 */

function daysAgo(n: number): string {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return toISODate(d)
}

export function seedDemoData(): void {
  if (storage.get(STORAGE_KEYS.seeded, false)) return
  const current = appointmentsService.list()
  if (current.length > 0) return

  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  const openDate = firstOpenDate(tomorrow)
  const slot = openDate ? firstAvailableSlot(openDate) : null

  const demo: Appointment[] = []

  const spa = SERVICES.find((s) => s.id === 'pedicure-premium')
  if (spa) {
    demo.push({
      id: crypto.randomUUID(),
      serviceId: spa.id,
      serviceName: spa.name,
      image: spa.image,
      price: spa.price,
      date: daysAgo(12),
      time: '15:30',
      clientName: 'Cliente',
      status: 'completed',
      createdAt: new Date().toISOString(),
    })
  }

  const manicure = SERVICES.find((s) => s.id === 'pedicure-classica')
  if (manicure) {
    demo.push({
      id: crypto.randomUUID(),
      serviceId: manicure.id,
      serviceName: manicure.name,
      image: manicure.image,
      price: manicure.price,
      date: daysAgo(6),
      time: '16:30',
      clientName: 'Cliente',
      status: 'cancelled',
      createdAt: new Date().toISOString(),
    })
  }

  const gel = SERVICES.find((s) => s.id === 'esmaltacao-gel')
  if (gel && openDate && slot) {
    const finalSlot = isSlotAvailable(openDate, slot) ? slot : '16:30'
    demo.push({
      id: crypto.randomUUID(),
      serviceId: gel.id,
      serviceName: gel.name,
      image: gel.image,
      price: gel.price,
      date: toISODate(openDate),
      time: finalSlot,
      clientName: 'Cliente',
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    })
  }

  storage.set(STORAGE_KEYS.appointments, demo)
  storage.set(STORAGE_KEYS.seeded, true)
}