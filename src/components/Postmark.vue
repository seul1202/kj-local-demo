<script setup>
// 소인 도장: 이중 원 + 가운데 줄 + 위 · 아래 글자
defineProps({
  top: { type: String, default: '' },
  bottom: { type: String, default: '' },
  middle: { type: String, default: '' },
  size: { type: Number, default: 64 },
  color: { type: String, default: 'var(--brand)' },
})
</script>

<template>
  <svg class="postmark" :width="size" :height="size" viewBox="0 0 100 100" :style="{ color }" aria-hidden="true">
    <defs>
      <path id="pm-top" d="M 18 50 A 32 32 0 0 1 82 50" />
      <path id="pm-bottom" d="M 16 50 A 34 34 0 0 0 84 50" />
    </defs>
    <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" stroke-width="3" />
    <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" stroke-width="1.5" />
    <line x1="10" y1="50" x2="90" y2="50" stroke="currentColor" stroke-width="1.5" />
    <text font-size="13" font-weight="700" fill="currentColor" letter-spacing="1"><textPath href="#pm-top" startOffset="50%" text-anchor="middle">{{ top }}</textPath></text>
    <text font-size="11" font-weight="700" fill="currentColor" letter-spacing="1"><textPath href="#pm-bottom" startOffset="50%" text-anchor="middle" dominant-baseline="hanging">{{ bottom }}</textPath></text>
    <text v-if="middle" x="50" y="62" font-size="11" font-weight="700" fill="currentColor" text-anchor="middle" font-family="IBM Plex Mono, monospace">{{ middle }}</text>
  </svg>
</template>
