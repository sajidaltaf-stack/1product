const shots: { test: (label: string) => boolean; src: string }[] = [
  { test: (label) => /video|cab|truck/.test(label), src: '/images/cushion-cab.jpg' },
  { test: (label) => /cut/.test(label), src: '/images/cushion-cutout.jpg' },
  { test: (label) => /office|desk/.test(label), src: '/images/cushion-office.jpg' },
  { test: (label) => /press|foam|demo/.test(label), src: '/images/foam-demo.jpg' },
]

export function placeholderForShot(label: string) {
  const key = label.toLowerCase()
  return shots.find((shot) => shot.test(key))?.src || '/images/cushion-hero.jpg'
}

export function placeholderForBenefit(note?: string | null, index = 0) {
  const key = (note || '').toLowerCase()
  if (/office|desk|chair/.test(key)) return '/images/benefit-desk.jpg'
  if (/closet|flat/.test(key)) return '/images/cushion-cutout.jpg'
  if (/truck|highway|cab/.test(key)) return '/images/benefit-haul.jpg'
  return index % 2 === 0 ? '/images/benefit-haul.jpg' : '/images/benefit-desk.jpg'
}

export const demoStill = '/images/foam-demo.jpg'
