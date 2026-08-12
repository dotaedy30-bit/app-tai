import { HeartOff, Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { EmptyState } from '../components/EmptyState'
import { ServiceCard } from '../components/ServiceCard'
import { ServiceCardSkeleton } from '../components/Skeleton'
import { favoritesService } from '../services/api'
import { FAVORITES_EVENT } from '../hooks/useFavorites'
import type { Service } from '../data/services'

export function Favorites() {
  const navigate = useNavigate()
  const [items, setItems] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let alive = true
    const load = () => {
      setLoading(true)
      void favoritesService.listServices().then((res) => {
        if (!alive) return
        setItems(res.data)
        setTimeout(() => alive && setLoading(false), 350)
      })
    }
    load()
    window.addEventListener(FAVORITES_EVENT, load)
    return () => {
      alive = false
      window.removeEventListener(FAVORITES_EVENT, load)
    }
  }, [])

  return (
    <div>
      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <ServiceCardSkeleton />
          <ServiceCardSkeleton />
        </div>
      ) : items.length === 0 ? (
        <EmptyState
          icon={HeartOff}
          title="Você ainda não adicionou nenhum serviço aos favoritos"
          text="Toque no coração de um serviço para guardá-lo aqui."
          actionLabel="Explorar serviços"
          onAction={() => navigate('/services')}
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <p className="text-tiny text-muted" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Sparkles size={13} style={{ color: 'var(--purple-400)' }} />
            {items.length} serviço{items.length === 1 ? '' : 's'} salvo{items.length === 1 ? '' : 's'}
          </p>
          {items.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      )}
    </div>
  )
}