export const BRAND = {
  name: 'Tai Montessi Estúdio',
  shortName: 'Tai Montessi',
  tagline: 'Unhas que revelam sua essência.',
  greeting: 'Bem-vindo ao app da Thai',
  whatsappNumber: '5595984030069',
  whatsappDisplay: '(95) 98403-0069',
  instagramHandle: '@tai_montessi_studio',
  instagramUrl: 'https://instagram.com/tai_montessi_studio',
  email: 'taimontessiestudio@gmail.com',
  address:
    'Bairro Manoel Bezerra, Rua Santo Antônio, nº 499, em frente ao Centro de Convivência Ledi Isabel.',
  addressShort: 'Rua Santo Antônio, nº 499 · Manoel Bezerra',
  city: 'Boa Vista · Roraima',
  mapsQuery:
    'Rua Santo Antônio 499, Manoel Bezerra, Boa Vista - RR, Brasil',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Rua Santo Antônio 499, Manoel Bezerra, Boa Vista - RR, Brasil'),
  shareText: 'Tai Montessi Estúdio — Unhas que revelam sua essência. Agende seu horário!',
}

export function whatsappLink(message?: string): string {
  const text = encodeURIComponent(
    message ?? 'Olá, Tai! Gostaria de agendar um horário no estúdio.',
  )
  return `https://wa.me/${BRAND.whatsappNumber}?text=${text}`
}

export const OPENING_HOURS_LABEL = [
  'Segunda a sexta: 14h30 às 18h30',
  'Sábado: 8h30 às 18h30',
  'Domingo: 8h30, 14h30 e 18h30',
] as const
