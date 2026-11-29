<script setup>
import { ref, computed } from 'vue'
import { state, me, myTrades } from '../store.js'
import { CATEGORIES, COUNTRIES } from '../data/constants.js'
import { t, tx, uname, countryName, catName } from '../i18n.js'
import { illust } from '../illust.js'
import Flag from '../components/Flag.vue'
import { AREAS } from '../data/places.js'
import PostCard from '../components/PostCard.vue'

// 포장 테이프에 반복 인쇄되는 문구
const tapeText = 'DOSI TOSHI · 도시 토시 · ドシトシ · 취급주의 · 取扱注意 · '.repeat(4)

const type = ref('REQUEST')
const country = ref(me.value.country === 'KR' ? 'JP' : 'KR')

// 머리 문구: 내 글 지원자 → 진행 중 거래 → 기본 순
const myOpenPosts = computed(() => state.posts.filter((p) => p.authorId === me.value.id && p.status === 'OPEN'))
const waiting = computed(() =>
  state.applications.filter((a) => a.status === 'WAITING' && myOpenPosts.value.some((p) => p.id === a.postId)).length,
)
const active = computed(() => myTrades(me.value.id).filter(({ trade }) => !['DONE', 'DISPUTE'].includes(trade.status)).length)
const headline = computed(() => {
  if (waiting.value) return t('home.applicants', { n: waiting.value })
  if (active.value) return t('home.trades', { n: active.value })
  return t('home.idle')
})
const applicantsLink = computed(() => {
  const p = myOpenPosts.value.find((x) => state.applications.some((a) => a.postId === x.id && a.status === 'WAITING'))
  return p ? '/posts/' + p.id : '/me'
})

// 카테고리 메뉴: 모집 중인 글 수 배지, 가장 많은 곳은 "인기"
const openCount = (key) => state.posts.filter((p) => p.status === 'OPEN' && p.category === key).length
const hotKey = computed(() => CATEGORIES.reduce((a, c) => (openCount(c.key) > openCount(a.key) ? c : a)).key)

// 로컬 여행지: 동네 자랑이나 여행 플랜이 있는 지방 권역
const inA = (a, country, region) => country === a.country && a.prefs.includes(region)
const locals = computed(() =>
  AREAS.filter((a) => !a.metro && (state.picks.some((k) => inA(a, k.country, k.region)) || state.plans.some((p) => inA(a, p.country, p.region)))).map((a) => ({
    ...a,
    count: state.posts.filter((x) => x.status === 'OPEN' && inA(a, x.itemCountry, x.region)).length,
    plans: state.plans.filter((p) => inA(a, p.country, p.region)).length,
  })),
)

const posts = computed(() =>
  state.posts
    .filter((p) => p.type === type.value)
    .filter((p) => country.value === 'ALL' || p.itemCountry === country.value)
    .sort((a, b) => (a.status === 'OPEN' ? 0 : 1) - (b.status === 'OPEN' ? 0 : 1) || b.bumpedAt - a.bumpedAt),
)
</script>

<template>
  <section class="home-head">
    <div class="tape" aria-hidden="true"><span>{{ tapeText }}</span></div>
    <div class="ship-label">
      <small>TO.</small>
      <p>{{ t('home.hello', { name: uname(me) }) }}<br /><b>{{ headline }}</b></p>
    </div>
  </section>

  <div class="home-sheet">
    <div class="quick">
      <RouterLink v-for="c in CATEGORIES" :key="c.key" :to="'/c/' + c.key">
        <i v-if="c.key === hotKey && openCount(c.key)" class="badge">{{ t('badge.hot') }}</i>
        <i v-else-if="openCount(c.key)" class="badge count">{{ openCount(c.key) }}</i>
        <img :src="illust(c.illust)" alt="" />
        {{ catName(c.key) }}
      </RouterLink>
    </div>

    <div class="airmail-banner">
      <div>
        <b>{{ t('home.banner.title') }}</b>
        <span>{{ t('home.banner.sub') }}</span>
      </div>
      <img :src="illust('airplane')" alt="" />
    </div>

    <div class="tiles">
      <RouterLink :to="applicantsLink" class="tile tile-green">
        <span>{{ t('home.tile.applicants') }}</span>
        <b>{{ t('unit.people', { n: waiting }) }}</b>
        <img :src="illust('letter')" alt="" />
      </RouterLink>
      <RouterLink to="/chats" class="tile tile-blue">
        <span>{{ t('home.tile.trades') }}</span>
        <b>{{ t('unit.count', { n: active }) }}</b>
        <img :src="illust('truck')" alt="" />
      </RouterLink>
    </div>

    <div class="section-head"><h3>{{ t('home.local') }}</h3></div>
    <p class="section-sub">{{ t('home.localSub') }}</p>
    <div class="locals">
      <RouterLink v-for="l in locals" :key="l.key" :to="'/r/' + l.key" class="local-card" :style="{ background: l.tint }">
        <img :src="illust(l.illust)" alt="" />
        <b>{{ tx(l.name) }}</b>
        <span><Flag :c="l.country" /> {{ t('place.items', { n: l.count }) }}</span>
        <span v-if="l.plans" class="local-plans">{{ t('plan.count', { n: l.plans }) }}</span>
      </RouterLink>
    </div>

    <div class="section-head">
      <div class="seg" style="margin: 0">
        <button :class="{ on: type === 'REQUEST' }" @click="type = 'REQUEST'">{{ t('type.REQUEST') }}</button>
        <button :class="{ on: type === 'OFFER' }" @click="type = 'OFFER'">{{ t('type.OFFER') }}</button>
      </div>
    </div>

    <div class="chips">
      <button :class="{ on: country === 'ALL' }" @click="country = 'ALL'">{{ t('filter.allCountries') }}</button>
      <button v-for="(c, k) in COUNTRIES" :key="k" :class="{ on: country === k }" @click="country = k">
        <Flag :c="k" /> {{ t('filter.countryItems', { country: countryName(k) }) }}
      </button>
    </div>

    <div class="list">
      <PostCard v-for="p in posts" :key="p.id" :post="p" />
      <div v-if="!posts.length" class="empty">
        {{ t('empty.posts') }}<br />
        <RouterLink to="/posts/new" class="btn btn-sm" style="margin-top: 10px">{{ t('btn.firstPost') }}</RouterLink>
      </div>
    </div>
  </div>
</template>
