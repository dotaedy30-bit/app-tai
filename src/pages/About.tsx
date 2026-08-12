import { Flower2, HeartHandshake, Sparkles } from 'lucide-react'
import { LogoMark } from '../components/Logo'
import { BRAND, whatsappLink } from '../data/branding'
import { ButtonLink } from '../components/Button'

export function About() {
  return (
    <div>
      <div className="center" style={{ flexDirection: 'column', gap: 12, padding: '18px 0 8px' }}>
        <LogoMark size={84} />
        <p className="script" style={{ fontSize: 24, color: 'var(--purple-500)' }}>
          {BRAND.tagline}
        </p>
      </div>

      <div className="gradient-card card" style={{ padding: 22, textAlign: 'center' }}>
        <p className="text-muted" style={{ lineHeight: 1.8, fontSize: 14 }}>
          O <strong style={{ color: 'var(--purple-700)' }}>Tai Montessi Estúdio</strong> nasceu do amor pela
          beleza e pelo cuidado com os detalhes. Aqui, cada atendimento é pensado para realçar o que você tem
          de mais especial: a sua essência.
        </p>
      </div>

      <p className="section-head__title" style={{ marginTop: 24 }}>
        Nossos cuidados
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }} className="mt-3">
        <div className="value-item">
          <span className="profile-row__icon">
            <Sparkles size={17} />
          </span>
          <div>
            <p style={{ fontSize: 14, fontWeight: 600 }}>Qualidade premium</p>
            <p className="text-small text-muted">Produtos de alta qualidade e técnicas atualizadas.</p>
          </div>
        </div>
        <div className="value-item">
          <span className="profile-row__icon">
            <HeartHandshake size={17} />
          </span>
          <div>
            <p style={{ fontSize: 14, fontWeight: 600 }}>Atendimento acolhedor</p>
            <p className="text-small text-muted">Cada cliente é única e recebe toda a atenção.</p>
          </div>
        </div>
        <div className="value-item">
          <span className="profile-row__icon">
            <Flower2 size={17} />
          </span>
          <div>
            <p style={{ fontSize: 14, fontWeight: 600 }}>Ambiente delicado</p>
            <p className="text-small text-muted">Espaço pensado para você relaxar de verdade.</p>
          </div>
        </div>
      </div>

      <div className="contact-card mt-5">
        <p style={{ fontSize: 16, fontWeight: 700 }}>Vamos nos conhecer?</p>
        <p className="text-small text-muted">Agende seu horário e venha viver essa experiência.</p>
        <ButtonLink variant="primary" block href={whatsappLink('Olá, Tai! Quero conhecer o estúdio.')} target="_blank" rel="noopener noreferrer">
          Falar com a Tai
        </ButtonLink>
      </div>
    </div>
  )
}