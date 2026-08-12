import { Heart } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components/Button'
import { BRAND } from '../data/branding'

export function NotFound() {
  const navigate = useNavigate()
  return (
    <div className="notfound">
      <span
        className="center"
        style={{
          width: 96,
          height: 96,
          borderRadius: '50%',
          background: 'var(--grad-soft)',
          color: 'var(--purple-400)',
        }}
      >
        <Heart size={44} strokeWidth={1.5} />
      </span>
      <h1 style={{ fontSize: 22, marginTop: 10 }}>Página não encontrada</h1>
      <p className="text-muted text-small">O caminho que você tentou acessar não existe.</p>
      <Button variant="soft" style={{ marginTop: 16 }} onClick={() => navigate('/home')}>
        Voltar ao início
      </Button>
      <p className="text-tiny text-muted" style={{ marginTop: 20 }}>
        {BRAND.name}
      </p>
    </div>
  )
}