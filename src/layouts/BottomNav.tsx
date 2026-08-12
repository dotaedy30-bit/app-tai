import { Calendar, Home, MoreHorizontal, Sparkles, User } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'

const ITEMS = [
  { label: 'Início', icon: Home, to: '/home' },
  { label: 'Serviços', icon: Sparkles, to: '/services' },
  { label: 'Agendar', icon: Calendar, to: '/book' },
  { label: 'Perfil', icon: User, to: '/profile' },
  { label: 'Mais', icon: MoreHorizontal, to: '/more' },
]

export function BottomNav() {
  const location = useLocation()
  const current = ITEMS.find((i) =>
    i.to === '/home' ? location.pathname === '/home' : location.pathname.startsWith(i.to),
  )

  return (
    <nav className="bottomnav" aria-label="Navegação principal">
      {ITEMS.map((item) => {
        const active = current?.to === item.to
        return (
          <NavLink key={item.to} to={item.to} className="bottomnav__item" aria-current={active ? 'page' : undefined}>
            <span
              key={active ? 'on' : 'off'}
              className={`bottomnav__icon ${active ? 'bottomnav__icon--active' : ''}`}
              style={active ? { animation: 'nav-bump 0.35s var(--ease-spring)' } : undefined}
            >
              <item.icon size={20} strokeWidth={active ? 2.4 : 2} />
            </span>
            <span className={`bottomnav__label ${active ? 'bottomnav__label--active' : ''}`}>{item.label}</span>
          </NavLink>
        )
      })}
    </nav>
  )
}
