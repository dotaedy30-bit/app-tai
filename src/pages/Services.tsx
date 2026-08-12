import { Search, SearchX } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { EmptyState } from '../components/EmptyState'
import { CategoryIcon } from '../components/icons'
import { ServiceCard } from '../components/ServiceCard'
import { ServiceCardSkeleton } from '../components/Skeleton'
import { CATEGORIES, SERVICES } from '../data/services'

export function Services() {
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const activeCategory = params.get('cat') ?? 'all'

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return SERVICES.filter(
      (s) =>
        (activeCategory === 'all' || s.category === activeCategory) &&
        (q === '' ||
          s.name.toLowerCase().includes(q) ||
          s.shortDescription.toLowerCase().includes(q)),
    )
  }, [activeCategory, query])

  useEffect(() => {
    setLoading(true)
    const t = setTimeout(() => setLoading(false), 420)
    return () => clearTimeout(t)
  }, [activeCategory, query])

  return (
    <div>
      <div className="searchbar">
        <Search size={17} />
        <input
          type="search"
          placeholder="Buscar serviços..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Buscar serviços"
        />
      </div>

      <div className="chips" style={{ marginTop: 14 }}>
        <button
          className={`chip ${activeCategory === 'all' ? 'chip--active' : ''}`}
          onClick={() => setParams({})}
        >
          Todos
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            className={`chip ${activeCategory === cat.id ? 'chip--active' : ''}`}
            onClick={() => setParams({ cat: cat.id })}
          >
            <CategoryIcon category={cat.id} size={14} />
            {cat.name}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 10 }}>
        {loading ? (
          <>
            <ServiceCardSkeleton />
            <ServiceCardSkeleton />
            <ServiceCardSkeleton />
          </>
        ) : results.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="Nenhum serviço encontrado"
            text="Tente buscar por outro nome ou categoria."
          />
        ) : (
          results.map((service) => <ServiceCard key={service.id} service={service} />)
        )}
      </div>
    </div>
  )
}