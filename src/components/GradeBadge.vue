<script setup>
import { computed } from 'vue'
import { state } from '../store.js'
import { gradeOf } from '../rules.js'
import { gradeLabel } from '../i18n.js'

const props = defineProps({ user: { type: Object, required: true } })
const g = computed(() => gradeOf(state, props.user))
</script>

<template>
  <span class="grade" :class="'grade-' + g.key">{{ gradeLabel(g) }}</span>
</template>
