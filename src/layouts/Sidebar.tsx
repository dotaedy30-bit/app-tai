import {
  Calendar,
  CalendarDays,
  ChevronRight,
  Download,
  Heart,
  Home,
  MapPin,
  Phone,
  Sparkles,
  User,
} from 'lucide-react'
import { useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { LogoMark } from '../components/Logo'
import { BRAND } from '../data/branding'
import { useInstallPrompt } from '../hooks/useInstallPrompt'
import { useProfile } from '../hooks/useProfile'
import { InstagramIcon } from '../components/icons'

interface SidebarProps {
  open: boolean
  onClose: () => void
}

const MAIN_MENU = [
  { label: 'Início', icon: Home, to: '/home', shimmer: false },
  { label: 'Serviços', icon: Sparkles, to: '/services', shimmer: false },
  { label: 'Agendar horário', icon: Calendar, to: '/book', shimmer: false },
  { label: 'Meus agendamentos', icon: CalendarDays, to: '/appointments', shimmer: true, shimmerDelay: 0.3 },
  { label: 'Favoritos', icon: Heart, to: '/favorites', shimmer: true, shimmerDelay: 0.6 },
  { label: 'Meu perfil', icon: User, to: '/profile', shimmer: false },
]

const ABOUT_MENU = [
  { label: 'Contato', icon: Phone, to: '/more/contato', shimmer: true, shimmerDelay: 0.2 },
  { label: 'Localização', icon: MapPin, to: '/more/localizacao', shimmer: true, shimmerDelay: 0.5 },
  { label: 'Instagram', icon: InstagramIcon, to: '/more/contato', external: BRAND.instagramUrl, shimmer: true, shimmerDelay: 0.8 },
  { label: 'Sobre o estúdio', icon: InstagramIcon, to: '/more/sobre', shimmer: false },
]

export function Sidebar({ open, onClose }: SidebarProps) {
  const navigate = useNavigate()
  const location = useLocation()
  const { profile } = useProfile()
  const { canInstall, promptInstall } = useInstallPrompt()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  const go = (to: string, external?: string) => {
    onClose()
    if (external) {
      window.open(external, '_blank', 'noopener,noreferrer')
      return
    }
    if (location.pathname !== to) navigate(to)
  }

  const isActive = (to: string) => (to === '/home' ? location.pathname === '/home' : location.pathname.startsWith(to))

  return (
    <div className="sidebar-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <aside className="sidebar" role="dialog" aria-label="Menu">
        <div className="sidebar__top">
          <LogoMark size={58} />
          <p className="sidebar__hello">
            Olá, <span className="text-gradient shine-text" style={{ fontWeight: 700 }}>{profile.name}</span>
          </p>
          <p className="sidebar__tagline script">{BRAND.tagline}</p>
        </div>

        <nav className="sidebar__nav">
          <p className="sidebar__group">Navegar</p>
          {MAIN_MENU.map((item) => (
            <button
              key={item.label}
              className={`sidebar__item ${isActive(item.to) ? 'sidebar__item--active' : ''}`}
              onClick={() => go(item.to)}
            >
              {item.shimmer ? (
                <span
                  className="shine-icon sidebar__icon-shimmer"
                  style={{ '--shine-delay': `${item.shimmerDelay ?? 0}s` } as React.CSSProperties}
                >
                  <item.icon size={19} strokeWidth={2.1} />
                </span>
              ) : (
                <item.icon size={19} strokeWidth={2.1} />
              )}
              <span>{item.label}</span>
              <ChevronRight size={16} className="sidebar__chev" />
            </button>
          ))}
          <p className="sidebar__group" style={{ marginTop: 18 }}>
            Estúdio
          </p>
          {ABOUT_MENU.map((item) => (
            <button
              key={item.label}
              className={`sidebar__item ${isActive(item.to) ? 'sidebar__item--active' : ''}`}
              onClick={() => go(item.to, item.external)}
            >
              {item.shimmer ? (
                <span
                  className="shine-icon sidebar__icon-shimmer"
                  style={{ '--shine-delay': `${item.shimmerDelay ?? 0}s` } as React.CSSProperties}
                >
                  <item.icon size={19} strokeWidth={2.1} />
                </span>
              ) : (
                <item.icon size={19} strokeWidth={2.1} />
              )}
              <span>{item.label}</span>
              <ChevronRight size={16} className="sidebar__chev" />
            </button>
          ))}
        </nav>

        {canInstall && (
          <div className="sidebar__install-wrap">
            <button
              className="sidebar__install"
              onClick={() => {
                void promptInstall()
              }}
              aria-label="Instalar aplicativo"
            >
              <Download size={17} strokeWidth={2.2} />
              <span>Instalar aplicativo</span>
            </button>
          </div>
        )}

        <div className="sidebar__footer">
          <p className="sidebar__powered">
            <span>Tecnologia fornecida por </span>
            <span className="text-gradient shine-text sidebar__powered-brand">VayPed</span>
          </p>
        </div>
      </aside>
    </div>
  )
}
