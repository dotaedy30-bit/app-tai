import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Header } from './Header'
import { Sidebar } from './Sidebar'
import { BottomNav } from './BottomNav'

const PAGE_TITLES: Record<string, string> = {
  '/services': 'Nossos serviços',
  '/appointments': 'Meus agendamentos',
  '/favorites': 'Favoritos',
  '/profile': 'Meu perfil',
  '/more': 'Mais',
  '/book': 'Agendar',
}

function routeTitle(pathname: string): string | null {
  for (const [prefix, title] of Object.entries(PAGE_TITLES)) {
    if (pathname.startsWith(prefix)) return title
  }
  return null
}

export function AppShell() {
  const location = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    setSidebarOpen(false)
  }, [location.pathname])

  const isHome = location.pathname === '/home' || location.pathname === '/'
  const hideNav = location.pathname.startsWith('/book')
  const title = routeTitle(location.pathname)

  return (
    <div className="app-root">
      <div className="app-shell">
        <Header
          variant={isHome ? 'home' : 'page'}
          title={title ?? ''}
          onMenu={() => setSidebarOpen(true)}
          transparent={isHome}
        />
        <main className={`app-content ${hideNav ? 'app-content--narrow-nav' : ''}`}>
          <div key={location.pathname} className="page-enter">
            <Outlet />
          </div>
        </main>
        {!hideNav && <BottomNav />}
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      </div>
    </div>
  )
}