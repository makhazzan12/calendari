<script setup>
// Finestra de sorpresa: regal que s'obre i, després, la "pàgina" del dia.
import { ref, onMounted, onBeforeUnmount } from 'vue'
import PhotoGallery from './PhotoGallery.vue'
import LovePoem from './LovePoem.vue'
import FinalSurprise from './FinalSurprise.vue'
import { burst } from '../effects'
const props = defineProps({ entry: Object })
const emit = defineEmits(['close'])
const opening = ref(true)
const onKey = (e) => e.key === 'Escape' && emit('close')
onMounted(() => {
  document.body.style.overflow = 'hidden'
  addEventListener('keydown', onKey)
  setTimeout(() => { opening.value = false; burst(innerWidth / 2, innerHeight / 3, 22) }, 1100)
})
onBeforeUnmount(() => { document.body.style.overflow = ''; removeEventListener('keydown', onKey) })
</script>

<template>
  <div class="overlay" role="dialog" aria-modal="true" :aria-label="`Sorpresa del dia ${entry.day}`">
    <div v-if="opening" class="gift" aria-hidden="true"><span class="lid">🎀</span><span class="box">🎁</span></div>
    <article v-else class="page" :class="{ wide: entry.day === 24 }">
      <FinalSurprise v-if="entry.day === 24" :entry="entry" @close="$emit('close')" />
      <template v-else>
        <p class="kicker">Dia {{ entry.day }} de 24</p>
        <PhotoGallery :src="entry.photo" />
        <LovePoem :text="entry.poem" />
        <p class="special">{{ entry.specialMessage }}</p>
        <button class="btn" @click="$emit('close')">Tornar al calendari</button>
      </template>
    </article>
  </div>
</template>
