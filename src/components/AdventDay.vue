<script setup>
// Una porta del calendari: bloquejada, disponible o ja oberta.
defineProps({ day: Number, locked: Boolean, opened: Boolean })
defineEmits(['select'])
</script>

<template>
  <button class="door" :class="{ locked, opened, available: !locked && !opened, last: day === 24 }"
    :aria-label="locked ? `Dia ${day}, encara bloquejat` : `Obrir el dia ${day}`" @click="$emit('select', $event)">
    <span class="bow" aria-hidden="true">🎀</span>
    <span class="num">{{ day }}</span>
    <span class="mark" aria-hidden="true">{{ locked ? '🔒' : opened ? '❤' : '✦' }}</span>
  </button>
</template>
