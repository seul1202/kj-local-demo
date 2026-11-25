<script setup>
import { computed } from 'vue'
import { state } from '../store.js'
import { userStats } from '../rules.js'
import { t, uname, regionName, countryName } from '../i18n.js'
import Avatar from './Avatar.vue'
import GradeBadge from './GradeBadge.vue'
import Icon from './Icon.vue'

const props = defineProps({ user: { type: Object, required: true }, size: { type: Number, default: 44 } })
const s = computed(() => userStats(state, props.user.id))
</script>

<template>
  <RouterLink :to="'/users/' + user.id" class="userchip">
    <Avatar :user="user" :size="size" />
    <div class="userchip-body">
      <div class="userchip-name">
        {{ uname(user) }} <GradeBadge :user="user" />
        <span v-if="user.localVerified" class="tag tag-verified"><Icon name="check" :size="11" :stroke="3" />{{ t('verified') }}</span>
      </div>
      <div class="muted small">
        {{ countryName(user.country) }} {{ regionName(user.region) }}
        · {{ t('chip.stats', { n: s.sent }) }}
        · ★ {{ s.rating ? s.rating.toFixed(1) : '-' }}
      </div>
    </div>
  </RouterLink>
</template>
