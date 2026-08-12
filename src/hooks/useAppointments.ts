import { useCallback, useEffect, useState } from 'react'
import { appointmentsService, type Appointment } from '../services/api'

export const APPOINTMENTS_EVENT = 'tai:appointments-changed'

export function notifyAppointmentsChanged() {
  window.dispatchEvent(new Event(APPOINTMENTS_EVENT))
}

export function useAppointments() {
  const [appointments, setAppointments] = useState<Appointment[]>(appointmentsService.list())

  useEffect(() => {
    const sync = () => setAppointments(appointmentsService.list())
    window.addEventListener(APPOINTMENTS_EVENT, sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener(APPOINTMENTS_EVENT, sync)
      window.removeEventListener('storage', sync)
    }
  }, [])

  const cancel = useCallback(async (id: string) => {
    const result = await appointmentsService.cancel(id)
    setAppointments(appointmentsService.list())
    notifyAppointmentsChanged()
    return result.data
  }, [])

  return { appointments, cancel }
}
