import { Brush, Footprints, RefreshCw, Wand2 } from 'lucide-react'
import type { ServiceCategory } from '../data/services'

export function InstagramIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

export function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.03-1.383L2.05 22l1.152-4.206A9.93 9.93 0 0 1 2.1 11.4c0-5.477 4.455-9.93 9.94-9.93 2.643 0 5.123 1.03 6.995 2.902a9.93 9.93 0 0 1 2.89 6.897c-.004 5.477-4.458 9.928-9.938 9.928m8.413-18.297A11.87 11.87 0 0 0 12.03 0C5.61 0 .16 5.456.16 12c0 2.133.557 4.213 1.612 6.025L.05 24l5.196-1.36A11.87 11.87 0 0 0 12.03 24c6.42 0 11.87-5.456 11.87-12 0-3.216-1.253-6.228-3.525-8.495" />
    </svg>
  )
}

const CATEGORY_ICONS: Record<ServiceCategory, typeof Brush> = {
  alongamento: Wand2,
  manutencao: RefreshCw,
  esmaltacao: Brush,
  pedicure: Footprints,
}

export function CategoryIcon({
  category,
  size = 22,
  strokeWidth = 2,
}: {
  category: ServiceCategory
  size?: number
  strokeWidth?: number
}) {
  const Icon = CATEGORY_ICONS[category]
  return <Icon size={size} strokeWidth={strokeWidth} />
}
