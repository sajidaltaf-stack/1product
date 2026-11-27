export function formatCAD(cents: number) {
  return new Intl.NumberFormat('en-CA', {
    style: 'currency',
    currency: 'CAD',
  }).format(cents / 100)
}

export function paragraphs(value: string | null | undefined) {
  return (value || '')
    .split(/\n\n+/)
    .map((part) => part.trim())
    .filter(Boolean)
}
