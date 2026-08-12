import { Heart } from 'lucide-react'
import { useFavorites } from '../hooks/useFavorites'
import { useToast } from '../hooks/useToast'

interface HeartButtonProps {
  serviceId: string
  serviceName: string
  size?: 'sm' | 'md'
}

export function HeartButton({ serviceId, serviceName, size = 'md' }: HeartButtonProps) {
  const { isFavorite, toggle } = useFavorites()
  const { toast } = useToast()
  const active = isFavorite(serviceId)

  const dim = size === 'sm' ? 34 : 38

  return (
    <button
      aria-label={active ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
      onClick={async (e) => {
        e.stopPropagation()
        e.preventDefault()
        const added = await toggle(serviceId)
        toast(added ? `${serviceName} salvo nos favoritos` : 'Removido dos favoritos', added ? 'success' : 'info')
      }}
      className="center"
      style={{
        width: dim,
        height: dim,
        borderRadius: '50%',
        background: active ? 'var(--pink-100)' : 'rgba(255,255,255,0.92)',
        color: active ? 'var(--pink-400)' : 'var(--ink-400)',
        boxShadow: 'var(--shadow-soft)',
        transition: 'transform 0.15s var(--ease-spring)',
      }}
      onMouseDown={(e) => {
        ;(e.currentTarget as HTMLButtonElement).style.transform = 'scale(0.88)'
      }}
      onMouseUp={(e) => {
        ;(e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)'
      }}
    >
      <Heart
        size={size === 'sm' ? 16 : 18}
        fill={active ? 'currentColor' : 'none'}
        strokeWidth={active ? 2.2 : 2}
        style={active ? { animation: 'heart-beat 0.9s ease' } : undefined}
      />
    </button>
  )
}
