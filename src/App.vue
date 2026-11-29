<script setup>
import { computed, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { state, me, myTrades } from './store.js'
import { t, lang } from './i18n.js'
import UserSwitcher from './components/UserSwitcher.vue'
import Icon from './components/Icon.vue'
import AppDialog from './components/AppDialog.vue'

const route = useRoute()
const tab = computed(() => {
  const p = route.path
  if (p === '/') return 'home'
  if (p === '/posts/new') return 'new'
  if (p.startsWith('/chats') || p.startsWith('/trades')) return 'chats'
  if (p === '/map' || p.startsWith('/r/')) return 'map'
  if (p === '/me') return 'me'
  return ''
})
const isHome = computed(() => route.path === '/')
// 상세 · 거래 화면은 하단 탭 대신 자체 버튼을 쓴다
const hideTabs = computed(() => /^\/(posts\/(?!new)|trades\/)/.test(route.path))
const activeTrades = computed(() =>
  myTrades(me.value.id).filter(({ trade }) => !['DONE', 'DISPUTE'].includes(trade.status)).length,
)
watchEffect(() => {
  document.title = t('app.title')
  document.documentElement.lang = lang.value
})
</script>

<template>
  <div class="shell">
    <header class="topbar" :class="{ brand: isHome }">
      <RouterLink to="/" class="logo"><img src="./assets/logo.png" :alt="t('app.logo')" /></RouterLink>
      <UserSwitcher />
    </header>

    <main class="content" :class="{ flush: isHome }">
      <RouterView :key="state.currentUserId + route.fullPath" />
    </main>

    <nav v-if="!hideTabs" class="tabbar">
      <RouterLink to="/" :class="{ on: tab === 'home' }"><span><Icon name="home" :size="23" /></span>{{ t('tab.home') }}</RouterLink>
      <RouterLink to="/chats" :class="{ on: tab === 'chats' }">
        <span><Icon name="chat" :size="23" /><i v-if="activeTrades" class="dot"></i></span>{{ t('tab.chats') }}
      </RouterLink>
      <RouterLink to="/posts/new" class="tab-write" :aria-label="t('tab.new')"><span><Icon name="plus" :size="26" :stroke="2.6" /></span></RouterLink>
      <RouterLink to="/map" :class="{ on: tab === 'map' }"><span><Icon name="pin" :size="23" /></span>{{ t('tab.map') }}</RouterLink>
      <RouterLink to="/me" :class="{ on: tab === 'me' }"><span><Icon name="user" :size="23" /></span>{{ t('tab.me') }}</RouterLink>
    </nav>
    <AppDialog />
  </div>
</template>
