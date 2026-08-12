import { ArrowRight, Clock } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Service } from '../data/services'
import { durationLabel, formatBRL } from '../utils/format'
import { ServicePhoto } from './ServicePhoto'
import { HeartButton } from './HeartButton'

interface ServiceCardProps {
  service: Service
  showHeart?: boolean
}

export function ServiceCard({ service, showHeart = true }: ServiceCardProps) {
  return (
    <Link to={`/services/${service.id}`} className="service-card">
      <div className="service-card__art">
        <ServicePhoto src={service.image} alt={service.name} category={service.category} width={74} height={74} />
      </div>
      <div className="service-card__body">
        <p className="service-card__name">{service.name}</p>
        <p className="service-card__desc">{service.shortDescription}</p>
        <div className="row" style={{ gap: 12 }}>
          <span className="service-card__price">{formatBRL(service.price)}</span>
          <span className="service-card__dur row" style={{ gap: 4 }}>
            <Clock size={12} />
            {durationLabel(service.durationMinutes)}
          </span>
        </div>
      </div>
      <div className="service-card__side">
        {showHeart && <HeartButton serviceId={service.id} serviceName={service.name} size="sm" />}
        <span className="service-card__arrow center">
          <ArrowRight size={15} />
        </span>
      </div>
    </Link>
  )
}