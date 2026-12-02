// Petita explosió de cors i espurnes a la posició (x, y).
export function burst(x, y, n = 14, chars = ['❤', '♥', '✦', '✧']) {
  for (let i = 0; i < n; i++) {
    const el = document.createElement('span')
    const a = Math.random() * Math.PI * 2, r = 50 + Math.random() * 110
    el.className = 'particle'
    el.textContent = chars[i % chars.length]
    el.style.cssText = `left:${x}px;top:${y}px;--dx:${Math.cos(a) * r}px;--dy:${Math.sin(a) * r - 30}px;font-size:${12 + Math.random() * 16}px`
    document.body.appendChild(el)
    setTimeout(() => el.remove(), 1500)
  }
}
