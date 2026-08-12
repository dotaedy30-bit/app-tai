import { Bell, ChevronLeft, Menu } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { BRAND } from '../data/branding'

interface HeaderProps {
  variant?: 'home' | 'page'
  title?: string
  onMenu?: () => void
  rightSlot?: React.ReactNode
  /** header transparente, integrado ao conteúdo (usado na Home) */
  transparent?: boolean
}

export function Header({ variant = 'page', title, onMenu, rightSlot, transparent = false }: HeaderProps) {
  const navigate = useNavigate()

  return (
    <header className={`header ${transparent ? 'header--transparent' : ''}`}>
      <div className="header__inner">
        {variant === 'home' ? (
          <>
            <button aria-label="Abrir menu" className="icon-btn icon-btn--ghost" onClick={onMenu}>
              <Menu size={21} />
            </button>
            <p className="header__greeting">
              {BRAND.greeting.split(' ').map((word, i) =>
                word.includes('♡') ? (
                  <span key={i} className="text-gradient" style={{ fontWeight: 700 }}>
                    {word}
                  </span>
                ) : (
                  <span key={i}>{word} </span>
                ),
              )}
            </p>
            <button aria-label="Notificações" className="icon-btn icon-btn--ghost icon-btn--bell" onClick={() => {}}>
              <Bell size={19} />
              <i className="bell-dot" />
            </button>
          </>
        ) : (
          <>
            <button aria-label="Voltar" className="icon-btn" onClick={() => navigate(-1)}>
              <ChevronLeft size={21} />
            </button>
            <p className="header__title">{title}</p>
            <div style={{ width: 38, display: 'flex', justifyContent: 'flex-end' }}>{rightSlot}</div>
          </>
        )}
      </div>
    </header>
  )
}