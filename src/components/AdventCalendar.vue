<script setup>
import { ref } from 'vue'
import AdventDay from './AdventDay.vue'
import { maxDay, isOpened, progress, daysToChristmas } from '../composables/useAdvent'
import { lockedMessage } from '../data/days'
import { burst } from '../effects'
const emit = defineEmits(['open'])
const toast = ref('')
let t
function select(day, e) {
  if (day > maxDay.value) {
    toast.value = lockedMessage
    clearTimeout(t); t = setTimeout(() => (toast.value = ''), 3800)
    return
  }
  burst(e.clientX, e.clientY, 12)
  emit('open', day)
}
</script>

<template>
  <main class="calendar">
    <h2 class="script">El nostre Nadal</h2>
    <p class="count">
      <template v-if="daysToChristmas === 0">Avui és Nadal 🎄</template>
      <template v-else-if="daysToChristmas !== null">Falten <strong>{{ daysToChristmas }}</strong> dies per a Nadal</template>
    </p>
    <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="24" :aria-valuenow="progress">
      <span class="bar" :style="{ width: (progress / 24) * 100 + '%' }" />
    </div>
    <p class="count small">{{ progress }} de 24 sorpreses descobertes</p>

    <div class="grid">
      <AdventDay v-for="n in 24" :key="n" :day="n" :locked="n > maxDay" :opened="isOpened(n)" @select="select(n, $event)" />
    </div>
    <Transition name="fade"><p v-if="toast" class="toast" role="status">{{ toast }}</p></Transition>
  </main>
</template>
