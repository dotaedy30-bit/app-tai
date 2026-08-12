import { Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'
import { LogoMark } from '../components/Logo'
import { storage, STORAGE_KEYS } from '../services/storage'

const SPARKS = [
  { top: '12%', left: '16%', size: 18, delay: '0s' },
  { top: '22%', right: '18%', size: 13, delay: '0.6s' },
  { top: '58%', left: '10%', size: 12, delay: '1.1s' },
  { top: '34%', right: '8%', size: 16, delay: '1.6s' },
  { top: '72%', right: '22%', size: 14, delay: '0.3s' },
  { top: '84%', left: '24%', size: 12, delay: '2s' },
  { top: '8%', right: '40%', size: 10, delay: '1.3s' },
]

export function Splash({ onDone }: { onDone: () => void }) {
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setExiting(true)
      storage.set(STORAGE_KEYS.splashSeen, true)
      setTimeout(() => onDone(), 550)
    }, 5000)
    return () => clearTimeout(timer)
  }, [onDone])

  useEffect(() => {
    const skip = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        setExiting(true)
        setTimeout(() => onDone(), 550)
      }
    }
    window.addEventListener('keydown', skip)
    return () => window.removeEventListener('keydown', skip)
  }, [onDone])

  return (
    <div className={`splash ${exiting ? 'splash--exit' : ''}`} aria-label="Tai Montessi Estúdio">
      <div
        className="splash__paint"
        style={{ width: 380, height: 380, left: -110, top: -110, background: '#f9d8ef' }}
      />
      <div
        className="splash__paint"
        style={{ width: 320, height: 320, right: -100, top: '22%', background: '#e6dcff' }}
      />
      <div
        className="splash__paint"
        style={{ width: 300, height: 300, left: -80, bottom: '6%', background: '#fbcfe8' }}
      />
      <div
        className="splash__paint"
        style={{ width: 260, height: 260, right: -70, bottom: '18%', background: '#ddd1ff' }}
      />

      {SPARKS.map((s, i) => (
        <Sparkles
          key={i}
          className="splash__spark"
          size={s.size}
          strokeWidth={2.2}
          style={{ top: s.top, left: s.left, right: s.right, animationDelay: s.delay }}
        />
      ))}

      <div className="splash__body">
        <div className="splash__logo-wrap">
          <div className="splash__logo">
            <LogoMark
              size={420}
              style={{ width: 'min(420px, 92vw)', height: 'auto' }}
            />
          </div>
        </div>
        <p className="splash__tagline script">
          <span className="splash__tagline-line">Unhas que revelam</span>
          <span className="splash__tagline-line">sua essência ♡</span>
        </p>
      </div>

      <div className="splash__powered">
        <span className="splash__powered-text">Tecnologia fornecida por</span>
        <span className="splash__powered-brand shine-text shine-text--premium">VayPed</span>
      </div>

      <div className="splash__loader">
        <div className="splash__bar">
          <i />
        </div>
        <p className="splash__loading">Carregando...</p>
      </div>
    </div>
  )
}