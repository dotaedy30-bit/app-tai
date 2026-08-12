import { BRAND } from '../data/branding'

const LOGO_SRC = '/icons/logo-tai-montessi.png'

export function LogoMark({ size = 64, style, className }: { size?: number; style?: React.CSSProperties; className?: string }) {
  return (
    <img
      src={LOGO_SRC}
      alt={`Logo ${BRAND.shortName}`}
      width={size}
      height={Math.round((size * 357) / 536)}
      className={className}
      style={{ display: 'block', objectFit: 'contain', ...style }}
      aria-hidden="false"
    />
  )
}

export function LogoWordmark({
  size = 'md',
  tagline = false,
}: {
  size?: 'sm' | 'md' | 'lg'
  tagline?: boolean
}) {
  const nameSize = size === 'sm' ? 15 : size === 'md' ? 19 : 26
  const subSize = size === 'sm' ? 8.5 : size === 'md' ? 10.5 : 13

  return (
    <div className="center" style={{ flexDirection: 'column', gap: 2 }}>
      <span
        style={{ fontSize: nameSize, fontWeight: 600, letterSpacing: '0.01em', lineHeight: 1.2 }}
        className="text-gradient"
      >
        {BRAND.shortName}
      </span>
      <span
        style={{
          fontSize: subSize,
          fontWeight: 600,
          letterSpacing: '0.32em',
          color: 'var(--ink-400)',
          textTransform: 'uppercase',
        }}
      >
        Estúdio
      </span>
      {tagline && (
        <span className="script" style={{ fontSize: size === 'lg' ? 19 : 14, color: 'var(--purple-500)' }}>
          {BRAND.tagline}
        </span>
      )}
    </div>
  )
}