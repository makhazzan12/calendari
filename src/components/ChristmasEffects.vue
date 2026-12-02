<script setup>
// Neu animada en un canvas de fons (respecta "reduir moviment").
import { ref, onMounted, onBeforeUnmount } from 'vue'
const cv = ref(null)
let raf, flakes = [], w = 0, h = 0

function resize() {
  const c = cv.value, dpr = Math.min(window.devicePixelRatio || 1, 2)
  w = innerWidth; h = innerHeight
  c.width = w * dpr; c.height = h * dpr
  c.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0)
}
onMounted(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  resize()
  const n = w < 600 ? 45 : 90
  flakes = Array.from({ length: n }, () => ({
    x: Math.random() * w, y: Math.random() * h, r: 1 + Math.random() * 2.6,
    v: 0.3 + Math.random() * 0.8, s: Math.random() * Math.PI * 2
  }))
  const ctx = cv.value.getContext('2d')
  const tick = () => {
    ctx.clearRect(0, 0, w, h)
    ctx.fillStyle = 'rgba(255,255,255,.85)'
    for (const f of flakes) {
      f.y += f.v; f.s += 0.01; f.x += Math.sin(f.s) * 0.4
      if (f.y > h + 5) { f.y = -5; f.x = Math.random() * w }
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill()
    }
    raf = requestAnimationFrame(tick)
  }
  tick()
  addEventListener('resize', resize)
})
onBeforeUnmount(() => { cancelAnimationFrame(raf); removeEventListener('resize', resize) })
</script>

<template><canvas ref="cv" class="snow" aria-hidden="true" /></template>
