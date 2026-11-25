<script setup>
// 윈도우는 국기 이모지를 그리지 못해서 SVG로 그린다 (간략화한 모양)
defineProps({ c: { type: String, required: true }, size: { type: Number, default: 16 } })
</script>

<template>
  <svg class="flag" :width="size" :height="size * 2 / 3" viewBox="0 0 30 20" aria-hidden="true">
    <rect width="30" height="20" fill="#fff" stroke="#d5d9e2" stroke-width="1" />
    <circle v-if="c === 'JP'" cx="15" cy="10" r="6" fill="#d7263d" />
    <template v-else>
      <path d="M10 10a5 5 0 0 1 10 0z" fill="#cd2e3a" />
      <path d="M10 10a5 5 0 0 0 10 0z" fill="#0047a0" />
      <g stroke="#111" stroke-width="1.2">
        <path d="M3 4.5l3 -2M4 5.5l3 -2M5 6.5l3 -2" />
        <path d="M22 2.5l3 2M23 1.5l3 2M24 3.5l3 2" transform="translate(0 1)" />
        <path d="M3 15.5l3 2M4 14.5l3 2M5 13.5l3 2" />
        <path d="M22 17.5l3 -2M23 16.5l3 -2M24 15.5l3 -2" />
      </g>
    </template>
  </svg>
</template>
