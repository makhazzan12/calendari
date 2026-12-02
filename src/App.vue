<script setup>
// Orquestra les pantalles: portada → calendari → sorpresa del dia.
import { ref, onMounted } from 'vue'
import HomePage from './components/HomePage.vue'
import AdventCalendar from './components/AdventCalendar.vue'
import SurpriseModal from './components/SurpriseModal.vue'
import ChristmasEffects from './components/ChristmasEffects.vue'
import { loadToday, markOpened } from './composables/useAdvent'
import { days } from './data/days'

const started = ref(false)
const current = ref(null)
const music = ref(false)
const hasMusic = ref(true)
const audio = ref(null)

onMounted(loadToday)

function toggleMusic() {
  const a = audio.value
  if (!a) return
  if (music.value) { a.pause(); music.value = false }
  else a.play().then(() => (music.value = true)).catch(() => (hasMusic.value = false))
}
function openDay(n) { current.value = days.find((d) => d.day === n); markOpened(n) }
</script>

<template>
  <ChristmasEffects />
  <audio ref="audio" src="/music/romantic.mp3" loop preload="none" @error="hasMusic = false" />
  <button v-if="hasMusic" class="music-btn" :aria-pressed="music" aria-label="Música de fons" @click="toggleMusic">
    {{ music ? '♫' : '♪' }}
  </button>
  <Transition name="fade" mode="out-in">
    <HomePage v-if="!started" @start="started = true" />
    <AdventCalendar v-else @open="openDay" />
  </Transition>
  <SurpriseModal v-if="current" :entry="current" @close="current = null" />
</template>
