<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { state, me, switchUser } from '../store.js'
import { gradeOf } from '../rules.js'
import { t, uname, regionName, gradeLabel } from '../i18n.js'
import Avatar from './Avatar.vue'
import Flag from './Flag.vue'
import Icon from './Icon.vue'

const open = ref(false)
const root = ref(null)
function pick(id) {
  switchUser(id)
  open.value = false
}
const onDoc = (e) => { if (root.value && !root.value.contains(e.target)) open.value = false }
onMounted(() => document.addEventListener('click', onDoc))
onBeforeUnmount(() => document.removeEventListener('click', onDoc))
</script>

<template>
  <div ref="root" class="switcher">
    <button class="switcher-btn" :title="t('switcher.title')" @click="open = !open">
      <Avatar :user="me" :size="28" />
      <b>{{ uname(me) }}</b>
      <Icon name="down" :size="14" />
    </button>
    <div v-if="open" class="switcher-menu">
      <div class="switcher-head">{{ t('switcher.title') }}</div>
      <button v-for="u in state.users" :key="u.id" class="switcher-item" :class="{ on: u.id === me.id }" @click="pick(u.id)">
        <Flag :c="u.country" :size="20" />
        <b>{{ uname(u) }}</b>
        <span class="muted small">{{ regionName(u.region) }}</span>
        <span class="grade" :class="'grade-' + gradeOf(state, u).key">{{ gradeLabel(gradeOf(state, u)) }}</span>
      </button>
    </div>
  </div>
</template>
