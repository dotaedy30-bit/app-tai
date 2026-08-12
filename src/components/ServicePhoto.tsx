import { ImageOff, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { getCategoryById, type ServiceCategory } from '../data/services'
import { CategoryIcon } from './icons'

interface ServicePhotoProps {
  src: string
  alt: string
  category?: ServiceCategory
  /** dimensões em px (evita layout shift) */
  width?: number
  height?: number
  eager?: boolean
  className?: string
  objectPosition?: string
}

/** Foto real do serviço com fallback visual caso a imagem falhe. */
export function ServicePhoto({
  src,
  alt,
  category,
  width,
  height,
  eager = false,
  className = '',
  objectPosition = 'center',
}: ServicePhotoProps) {
  const [error, setError] = useState(false)
  const cat = category ? getCategoryById(category) : undefined

  return (
    <div
      className={`photo ${className}`}
      style={width && height ? { width, height } : undefined}
    >
      {error ? (
        <div className={`photo__fallback ${cat?.art ?? 'art--f'}`} role="img" aria-label={alt}>
          <span className="art__blob" style={{ width: '70%', height: '70%', left: '-12%', top: '-18%', background: '#F9A8D4' }} />
          <span className="art__blob" style={{ width: '60%', height: '60%', right: '-10%', bottom: '-14%', background: '#C4B5FD' }} />
          <Sparkles size={18} strokeWidth={2.2} style={{ position: 'absolute', top: '14%', right: '12%', color: 'rgba(255,255,255,0.9)' }} />
          {cat && <CategoryIcon category={cat.id} size={26} strokeWidth={1.8} />}
          {!cat && <ImageOff size={24} style={{ color: 'rgba(255,255,255,0.9)' }} />}
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setError(true)}
          style={{ objectPosition }}
        />
      )}
    </div>
  )
}
