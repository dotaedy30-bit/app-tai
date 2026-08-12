import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/tokens.css'
import './styles/base.css'
import './styles/animations.css'
import './styles/components.css'
import './styles/layouts.css'
import './styles/pages.css'
import App from './App'
import { seedDemoData } from './services/seed'

seedDemoData()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      /* SW indisponível — segue em modo online */
    })
  })
}
