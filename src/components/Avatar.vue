<script setup>
import Flag from './Flag.vue'
import { uname } from '../i18n.js'

defineProps({ user: { type: Object, required: true }, size: { type: Number, default: 40 } })
</script>

<template>
  <span class="avatar" :style="{ width: size + 'px', height: size + 'px', background: user.color, fontSize: size * 0.42 + 'px' }">
    {{ uname(user).slice(0, 1) }}
    <Flag class="avatar-flag" :c="user.country" :size="Math.max(12, size * 0.4)" />
  </span>
</template>
