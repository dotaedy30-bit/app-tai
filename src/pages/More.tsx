import {
  CalendarDays,
  ChevronRight,
  Download,
  Heart,
  Info,
  Lock,
  MapPin,
  Phone,
  Share2,
  Shield,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import type { ComponentType } from 'react'
import { InstagramIcon } from '../components/icons'
import { BRAND } from '../data/branding'
import { useInstallPrompt } from '../hooks/useInstallPrompt'
import { useToast } from '../hooks/useToast'

export function More() {
  const navigate = useNavigate()
  const { toast } = useToast()
  const { canInstall, promptInstall } = useInstallPrompt()

  const handleInstall = async () => {
    const accepted = await promptInstall()
    if (accepted) toast('Aplicativo instalado na tela inicial')
  }

  const handleShare = async () => {
    const shareData = { title: BRAND.name, text: BRAND.shareText, url: window.location.origin }
    try {
      if (navigator.share) {
        await navigator.share(shareData)
      } else {
        await navigator.clipboard.writeText(`${BRAND.shareText} ${window.location.origin}`)
        toast('Link do app copiado para a área de transferência')
      }
    } catch {
      /* usuário cancelou o compartilhamento */
    }
  }

  const openInstagram = () => {
    window.open(BRAND.instagramUrl, '_blank', 'noopener,noreferrer')
  }

  const groups: {
    title: string
    items: { label: string; icon: ComponentType<{ size?: number }>; onClick: () => void; external?: boolean }[]
  }[] = [
    {
      title: 'Minha conta',
      items: [
        {
          label: 'Favoritos',
          icon: Heart,
          onClick: () => navigate('/favorites'),
        },
        {
          label: 'Meus agendamentos',
          icon: CalendarDays,
          onClick: () => navigate('/appointments'),
        },
      ],
    },
    {
      title: 'Estúdio',
      items: [
        { label: 'Contato', icon: Phone, onClick: () => navigate('/more/contato') },
        { label: 'Localização', icon: MapPin, onClick: () => navigate('/more/localizacao') },
        { label: 'Instagram', icon: InstagramIcon, onClick: openInstagram, external: true },
        { label: 'Sobre o estúdio', icon: Info, onClick: () => navigate('/more/sobre') },
      ],
    },
    {
      title: 'Informações',
      items: [
        ...(canInstall
          ? [
              {
                label: 'Instalar aplicativo',
                icon: Download,
                onClick: handleInstall,
              },
            ]
          : []),
        { label: 'Política de privacidade', icon: Shield, onClick: () => navigate('/more/privacidade') },
        { label: 'Termos de uso', icon: Lock, onClick: () => navigate('/more/termos') },
        { label: 'Compartilhar aplicativo', icon: Share2, onClick: handleShare },
      ],
    },
  ]

  return (
    <div>
      {groups.map((group) => (
        <div key={group.title}>
          <p
            className="text-tiny"
            style={{
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--ink-300)',
              margin: '4px 4px 10px',
            }}
          >
            {group.title}
          </p>
          <div className="list-card">
            {group.items.map((item) => (
              <button key={item.label} className="list-item" onClick={item.onClick}>
                <span className="list-item__icon">
                  <item.icon size={17} />
                </span>
                <span>{item.label}</span>
                {item.external && (
                  <span className="text-tiny" style={{ color: 'var(--ink-300)' }}>
                    {BRAND.instagramHandle}
                  </span>
                )}
                <ChevronRight size={18} className="list-item__chev" />
              </button>
            ))}
          </div>
          <div style={{ height: 20 }} />
        </div>
      ))}
    </div>
  )
}