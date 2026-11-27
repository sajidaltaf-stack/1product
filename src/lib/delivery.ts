export function addBusinessDays(start: Date, days: number) {
  const date = new Date(start)
  let left = days
  while (left > 0) {
    date.setDate(date.getDate() + 1)
    const day = date.getDay()
    if (day !== 0 && day !== 6) left -= 1
  }
  return date
}

const dayFormat = new Intl.DateTimeFormat('en-CA', {
  month: 'short',
  day: 'numeric',
})

export function deliveryRange(minDays: number, maxDays: number, from = new Date()) {
  const start = addBusinessDays(from, minDays)
  const end = addBusinessDays(from, maxDays)
  return `${dayFormat.format(start)} – ${dayFormat.format(end)}`
}
