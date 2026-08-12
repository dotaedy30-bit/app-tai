export type ServiceCategory = 'alongamento' | 'manutencao' | 'esmaltacao' | 'pedicure'

export type ServiceDifficulty = 'simples' | 'intermediaria' | 'elaborada'

export const DIFFICULTY_LABELS: Record<ServiceDifficulty, { label: string; hint: string }> = {
  simples: { label: 'Simples', hint: 'Esmaltação lisa com acabamento tradicional.' },
  intermediaria: { label: 'Intermediária', hint: 'Francesinha, combinações e detalhes simples.' },
  elaborada: { label: 'Elaborada', hint: 'Nail art, desenhos e acabamento premium.' },
}

export interface Service {
  id: string
  name: string
  shortDescription: string
  description: string
  price: number
  durationMinutes: number
  category: ServiceCategory
  image: string
  difficulty: ServiceDifficulty
  popular?: boolean
  highlights: string[]
  galleryImages: string[]
}

export interface ServiceCategoryInfo {
  id: ServiceCategory
  name: string
  icon: string
  art: string
}

export const CATEGORIES: ServiceCategoryInfo[] = [
  { id: 'alongamento', name: 'Alongamento', icon: 'wand', art: 'art--a' },
  { id: 'manutencao', name: 'Manutenção', icon: 'refresh', art: 'art--b' },
  { id: 'esmaltacao', name: 'Esmaltação', icon: 'brush', art: 'art--c' },
  { id: 'pedicure', name: 'Pedicure', icon: 'footprints', art: 'art--d' },
]

const IMG = '/imagem'

export const SERVICES: Service[] = [
  {
    id: 'alongamento-f1',
    name: 'Alongamento molde F1',
    shortDescription: 'Alongamento em gel com acabamento perfeito.',
    description:
      'Alongamento em gel F1 com estrutura leve, resistente e natural. Cada unha é esculpida e finalizada com precisão para um resultado delicado, elegante e duradouro. Ideal para quem busca comprimento e sofisticação sem perder a leveza.',
    price: 100,
    durationMinutes: 180,
    category: 'alongamento',
    image: `${IMG}/alongamento-molde-f1.png`,
    difficulty: 'elaborada',
    popular: true,
    highlights: [
      'Gel premium de alta durabilidade',
      'Acabamento natural e delicado',
      'Estrutura leve e resistente',
    ],
    galleryImages: [`${IMG}/alongamento-molde-f1.png`, `${IMG}/alongamento-detalhe.png`, `${IMG}/esmaltacao-gel-mao-pe.png`],
  },
  {
    id: 'manutencao',
    name: 'Manutenção',
    shortDescription: 'Manutenção do alongamento em gel.',
    description:
      'Renove o seu alongamento com a manutenção completa: limpeza, retirada do excesso de crescimento, ajuste da estrutura e finalização com a cor de sua preferência. Seu alongamento sempre impecável e confortável.',
    price: 80,
    durationMinutes: 120,
    category: 'manutencao',
    image: `${IMG}/manutencao-alongamento.png`,
    difficulty: 'intermediaria',
    popular: true,
    highlights: [
      'Ajuste da estrutura',
      'Limpeza e cuidados',
      'Nova cor ou manutenção da cor',
    ],
    galleryImages: [`${IMG}/manutencao-alongamento.png`, `${IMG}/alongamento-molde-f1.png`, `${IMG}/alongamento-detalhe.png`],
  },
  {
    id: 'esmaltacao-reconstrucao-pe',
    name: 'Pedicure com esmaltação em gel e reconstrução',
    shortDescription: 'Esmaltação em gel com reconstrução para os pés.',
    description:
      'Esmaltação em gel completa para os pés com reconstrução da unha, garantindo firmeza, brilho e cor impecável por semanas. Cura em lâmpada LED para secagem imediata e acabamento de salão.',
    price: 80,
    durationMinutes: 90,
    category: 'pedicure',
    image: `${IMG}/Pedicure/pedicure-01.webp`,
    difficulty: 'elaborada',
    highlights: [
      'Reconstrução da unha',
      'Cura em lâmpada LED',
      'Brilho intenso e durabilidade',
    ],
    galleryImages: [`${IMG}/Pedicure/pedicure-01.webp`, `${IMG}/Pedicure/pedicure-03.webp`, `${IMG}/Pedicure/pedicure-07.webp`],
  },
  {
    id: 'pedicure-francesinha',
    name: 'Pedicure com francesinha',
    shortDescription: 'Francesinha clássica com acabamento delicado.',
    description:
      'Pedicure completa com francesinha clássica: base lisa, ponta delicada e finalização com extra brilho. Cuidado com as cutículas e esmaltação impecável para um visual elegante e atemporal.',
    price: 45,
    durationMinutes: 60,
    category: 'pedicure',
    image: `${IMG}/Pedicure/pedicure-02.webp`,
    difficulty: 'intermediaria',
    highlights: [
      'Francesinha clássica',
      'Cuidado completo com cutículas',
      'Acabamento com extra brilho',
    ],
    galleryImages: [`${IMG}/Pedicure/pedicure-02.webp`, `${IMG}/Pedicure/pedicure-01.webp`, `${IMG}/Pedicure/pedicure-05.webp`],
  },
  {
    id: 'pedicure-esmaltacao-gel',
    name: 'Pedicure com esmaltação em gel',
    shortDescription: 'Esmaltação em gel para pés com secagem imediata.',
    description:
      'Pedicure com esmaltação em gel de longa duração: cor uniforme, secagem imediata em lâmpada LED e brilho de salão por semanas. Escolha a cor da estação e aproveite.',
    price: 50,
    durationMinutes: 60,
    category: 'pedicure',
    image: `${IMG}/Pedicure/pedicure-03.webp`,
    difficulty: 'intermediaria',
    highlights: [
      'Secagem imediata em LED',
      'Duração de até 3 semanas',
      'Cor uniforme e brilho intenso',
    ],
    galleryImages: [`${IMG}/Pedicure/pedicure-03.webp`, `${IMG}/Pedicure/pedicure-02.webp`, `${IMG}/Pedicure/pedicure-06.webp`],
  },
  {
    id: 'pedicure-classica',
    name: 'Pedicure clássica',
    shortDescription: 'Cuidado tradicional para pés com esmaltação comum.',
    description:
      'Pedicure tradicional: corte, lixamento, cuidado com as cutículas, hidratação e esmaltação comum de sua preferência. O cuidado clássico que mantém seus pés sempre bonitos e confortáveis.',
    price: 40,
    durationMinutes: 60,
    category: 'pedicure',
    image: `${IMG}/Pedicure/pedicure-04.webp`,
    difficulty: 'simples',
    highlights: [
      'Corte e lixamento',
      'Cuidado com cutículas',
      'Hidratação e esmaltação comum',
    ],
    galleryImages: [`${IMG}/Pedicure/pedicure-04.webp`, `${IMG}/Pedicure/pedicure-01.webp`, `${IMG}/Pedicure/pedicure-05.webp`],
  },
  {
    id: 'pedicure-arte-delicada',
    name: 'Pedicure com arte delicada',
    shortDescription: 'Detalhes delicados aplicados à mão.',
    description:
      'Pedicure com esmaltação e arte aplicada à mão: detalhes finos, flores ou traços delicados que valorizam o visual sem exageros. Acabamento refinado para quem ama sofisticação discreta.',
    price: 55,
    durationMinutes: 75,
    category: 'pedicure',
    image: `${IMG}/Pedicure/pedicure-05.webp`,
    difficulty: 'intermediaria',
    highlights: [
      'Arte delicada aplicada à mão',
      'Combinação de cores harmoniosa',
      'Acabamento refinado',
    ],
    galleryImages: [`${IMG}/Pedicure/pedicure-05.webp`, `${IMG}/Pedicure/pedicure-04.webp`, `${IMG}/Pedicure/pedicure-02.webp`],
  },
  {
    id: 'pedicure-nail-art',
    name: 'Pedicure com nail art',
    shortDescription: 'Nail art criativa com desenhos e decoração.',
    description:
      'Pedicure com nail art completa: desenhos, decoração e combinações criativas escolhidas para o seu estilo. Cada unha é finalizada com capricho para um resultado único e marcante.',
    price: 65,
    durationMinutes: 90,
    category: 'pedicure',
    image: `${IMG}/Pedicure/pedicure-06.webp`,
    difficulty: 'elaborada',
    highlights: [
      'Desenhos e decoração',
      'Combinações criativas',
      'Finalização com brilho',
    ],
    galleryImages: [`${IMG}/Pedicure/pedicure-06.webp`, `${IMG}/Pedicure/pedicure-03.webp`, `${IMG}/Pedicure/pedicure-07.webp`],
  },
  {
    id: 'pedicure-premium',
    name: 'Pedicure premium',
    shortDescription: 'Ritual completo com esmaltação premium.',
    description:
      'Experiência premium: imersão relaxante, esfoliação, hidratação profunda, massagem e finalização com esmaltação premium e acabamento impecável. Um ritual completo de bem-estar e beleza para os seus pés.',
    price: 90,
    durationMinutes: 90,
    category: 'pedicure',
    image: `${IMG}/Pedicure/pedicure-07.webp`,
    difficulty: 'elaborada',
    highlights: [
      'Imersão e esfoliação',
      'Hidratação profunda e massagem',
      'Esmaltação premium e acabamento impecável',
    ],
    galleryImages: [`${IMG}/Pedicure/pedicure-07.webp`, `${IMG}/Pedicure/pedicure-06.webp`, `${IMG}/Pedicure/pedicure-01.webp`],
  },
  {
    id: 'esmaltacao-gel',
    name: 'Esmaltação em gel — pé ou mão',
    shortDescription: 'Esmaltação em gel para mãos ou pés.',
    description:
      'Esmaltação em gel com secagem imediata em lâmpada LED, esmaltação uniforme e brilho de salão que dura por semanas. Escolha a cor da estação e aproveite.',
    price: 50,
    durationMinutes: 60,
    category: 'esmaltacao',
    image: `${IMG}/esmaltacao-gel-mao-pe.png`,
    difficulty: 'simples',
    popular: true,
    highlights: [
      'Secagem imediata',
      'Duração de até 3 semanas',
      'Cores da estação',
    ],
    galleryImages: [`${IMG}/esmaltacao-gel-mao-pe.png`, `${IMG}/Pedicure/pedicure-04.webp`, `${IMG}/esmaltacao-gel-reconstrucao-pe.png`],
  },
]

export const PROMO = {
  title: 'Promoção da semana',
  serviceName: 'Esmaltação em gel com reconstrução',
  price: 80,
  badge: 'Oferta por tempo limitado',
}

export function getServiceById(id: string | undefined): Service | undefined {
  return SERVICES.find((s) => s.id === id)
}

export function getServicesByCategory(category: string | undefined): Service[] {
  if (!category) return SERVICES
  return SERVICES.filter((s) => s.category === category)
}

export function getCategoryById(id: string): ServiceCategoryInfo | undefined {
  return CATEGORIES.find((c) => c.id === id)
}
