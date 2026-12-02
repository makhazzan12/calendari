<script setup>
import { heroPhrase } from '../data/days'
import { burst } from '../effects'
defineEmits(['start'])
const go = (e, emit) => { burst(e.clientX, e.clientY, 18); setTimeout(emit, 350) }
</script>

<template>
  <main class="home">
    <p class="kicker">El nostre petit univers</p>
    <h1 class="script">24 dies, 24 motius per estimar-te</h1>
    <p class="welcome">Benvinguda, amor meu. Aquesta pàgina és només teva.</p>

    <svg class="scene" viewBox="0 0 320 190" role="img" aria-label="Una casa il·luminada sota la neu amb un arbre de Nadal">
      <defs>
        <radialGradient id="glow"><stop offset="0" stop-color="#ffd98a" /><stop offset="1" stop-color="#ffd98a" stop-opacity="0" /></radialGradient>
      </defs>
      <ellipse cx="160" cy="178" rx="150" ry="10" fill="#fff" opacity=".9" />
      <circle cx="120" cy="118" r="60" fill="url(#glow)" />
      <rect x="80" y="104" width="86" height="68" rx="4" fill="#f3dccf" />
      <path d="M70 108 L123 66 L176 108 Z" fill="#b83a4b" />
      <path d="M70 108 L123 66 L176 108" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" />
      <rect x="100" y="122" width="22" height="22" rx="3" fill="#ffd98a" /><rect x="132" y="130" width="20" height="42" rx="3" fill="#7a4a36" />
      <path d="M235 172 L235 160 M235 160 L212 160 L235 126 L218 126 L235 94 L222 94 L235 62 L248 94 L235 94 L252 126 L235 126 L258 160 Z" fill="#4d7a5a" />
      <path d="M235 55 l3 8 8 1 -6 5 2 8 -7 -4 -7 4 2 -8 -6 -5 8 -1 z" fill="#c9a24b" />
      <circle cx="228" cy="130" r="3" fill="#b83a4b" /><circle cx="243" cy="108" r="3" fill="#ffd98a" /><circle cx="232" cy="84" r="3" fill="#f6d6dc" />
    </svg>

    <p class="phrase">«{{ heroPhrase }}»</p>
    <button class="btn" @click="go($event, () => $emit('start'))">Descobreix el nostre Nadal</button>
  </main>
</template>
