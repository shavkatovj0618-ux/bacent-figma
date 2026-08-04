export function formatPrice(value: number): string {
  return '$' + value.toLocaleString('en-US')
}

export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
