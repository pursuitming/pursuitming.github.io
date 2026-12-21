import { ref } from 'vue'

export const THEMES = [
  { id: 'meadow', name: '草地', cls: 'sw-meadow' },
  { id: 'ocean', name: '海洋', cls: 'sw-ocean' },
  { id: 'sunset', name: '日落', cls: 'sw-sunset' },
  { id: 'night', name: '夜晚', cls: 'sw-night' }
]

const META_COLORS = { meadow: '#4F8A45', ocean: '#2E83A8', sunset: '#C65F38', night: '#131922' }

export const theme = ref('meadow')

export function setTheme(id) {
  if (!THEMES.some((t) => t.id === id)) id = 'meadow'
  theme.value = id
  document.documentElement.setAttribute('data-theme', id)
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', META_COLORS[id] || '#4F8A45')
  try { localStorage.setItem('pb-theme', id) } catch (e) {}
}

export function initTheme() {
  let saved = 'meadow'
  try { saved = localStorage.getItem('pb-theme') || 'meadow' } catch (e) {}
  setTheme(saved)
}
