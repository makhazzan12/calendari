<script setup>
import { computed } from 'vue'
const props = defineProps({ text: String })
const stanzas = computed(() => props.text.split('\n\n').map((s) => s.split('\n')))
</script>

<template>
  <div class="poem">
    <p v-for="(lines, i) in stanzas" :key="i" class="stanza">
      <template v-for="(l, j) in lines" :key="j">{{ l }}<br v-if="j < lines.length - 1" /></template>
    </p>
  </div>
</template>
