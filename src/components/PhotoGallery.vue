<script setup>
// Foto amb marc elegant, efecte de revelatge i vista a pantalla completa.
import { ref } from 'vue'
defineProps({ src: String, alt: { type: String, default: 'Una fotografia nostra' } })
const full = ref(false)
const failed = ref(false)
</script>

<template>
  <figure class="frame">
    <button class="photo-btn" :aria-label="'Veure la foto a pantalla completa'" @click="full = true">
      <img v-if="!failed" :src="src" :alt="alt" class="develop" loading="lazy" @error="failed = true" />
      <div v-else class="photo-missing">❤<small>Posa aquí la vostra foto</small></div>
    </button>
    <span class="corner tl">✦</span><span class="corner br">✦</span>
  </figure>
  <Teleport to="body">
    <div v-if="full && !failed" class="lightbox" role="dialog" aria-modal="true" @click="full = false">
      <img :src="src" :alt="alt" />
      <button class="close" aria-label="Tancar">×</button>
    </div>
  </Teleport>
</template>
