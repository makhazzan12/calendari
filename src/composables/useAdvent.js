import { ref, computed } from 'vue'

export const YEAR = 2026
const KEY = `advent-opened-${YEAR}`
const parts = ref(null)

function read() { try { return JSON.parse(localStorage.getItem(KEY) || '[]') } catch { return [] } }
const opened = ref(read())

const madridNow = () => {
  const [y, m, d] = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit'
  }).format(new Date()).split('-').map(Number)
  return { y, m, d }
}

// Data real: primer es demana al servidor (/api/today); si no hi és, Europe/Madrid del dispositiu.
export async function loadToday() {
  let p
  try {
    const r = await fetch('/api/today', { cache: 'no-store' })
    if (!r.ok) throw new Error('no api')
    p = await r.json()
  } catch { p = madridNow() }
  // Només en desenvolupament: ?preview=12 simula el 12 de desembre.
  if (import.meta.env.DEV) {
    const n = Number(new URLSearchParams(location.search).get('preview'))
    if (n) p = { y: YEAR, m: 12, d: n }
  }
  parts.value = p
}

export const maxDay = computed(() => {
  if (!parts.value) return 0
  const { y, m, d } = parts.value
  if (y > YEAR) return 24
  return y === YEAR && m === 12 ? Math.min(d, 24) : 0
})

export const daysToChristmas = computed(() => {
  if (!parts.value) return null
  const { y, m, d } = parts.value
  const diff = Math.round((Date.UTC(YEAR, 11, 25) - Date.UTC(y, m - 1, d)) / 864e5)
  return Math.max(diff, 0)
})

export const isOpened = (day) => opened.value.includes(day)
export const progress = computed(() => opened.value.length)
export function markOpened(day) {
  if (opened.value.includes(day)) return
  opened.value = [...opened.value, day]
  try { localStorage.setItem(KEY, JSON.stringify(opened.value)) } catch { /* mode privat */ }
}
