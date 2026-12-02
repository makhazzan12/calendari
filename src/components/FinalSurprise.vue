<script setup>
// Dia 24: pluja de cors, poema llarg, carta final i missatge.
import { onMounted, onBeforeUnmount } from 'vue'
import PhotoGallery from './PhotoGallery.vue'
import LovePoem from './LovePoem.vue'
import { burst } from '../effects'
defineProps({ entry: Object })
defineEmits(['close'])
let id
onMounted(() => {
  let n = 0
  id = setInterval(() => {
    burst(Math.random() * innerWidth, innerHeight * (0.15 + Math.random() * 0.5), 16, ['❤', '✦', '♥', '✧', '❄'])
    if (++n > 14) clearInterval(id)
  }, 350)
})
onBeforeUnmount(() => clearInterval(id))
</script>

<template>
  <div class="final">
    <h3 class="script big">Feliç Nadal, amor meu</h3>
    <PhotoGallery :src="entry.photo" />
    <LovePoem :text="entry.poem" />
    <div class="letter">
      <p v-for="(l, i) in entry.letter" :key="i" :class="{ sign: i === entry.letter.length - 1 }">{{ l }}</p>
    </div>
    <p class="special gold">{{ entry.finalMessage }}</p>
    <button class="btn" @click="$emit('close')">Tornar al calendari</button>
  </div>
</template>
