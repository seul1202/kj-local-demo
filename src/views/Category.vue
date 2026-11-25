<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { state } from '../store.js'
import { CATEGORIES, COUNTRIES, categoryOf } from '../data/constants.js'
import { toKRW, currencyOf } from '../rules.js'
import { t, catName, countryName } from '../i18n.js'
import { illust } from '../illust.js'
import Flag from '../components/Flag.vue'
import Icon from '../components/Icon.vue'
import PostCard from '../components/PostCard.vue'

const route = useRoute()
const router = useRouter()
const key = computed(() => route.params.key)
const cat = computed(() => categoryOf(key.value))

const type = ref('ALL')
const country = ref('ALL')
const sort = ref('new')

const inCat = computed(() => state.posts.filter((p) => p.category === key.value))
const openCount = computed(() => inCat.value.filter((p) => p.status === 'OPEN').length)
const krw = (p, field) => toKRW(p[field], currencyOf(p.itemCountry))

const posts = computed(() => {
  const list = inCat.value
    .filter((p) => type.value === 'ALL' || p.type === type.value)
    .filter((p) => country.value === 'ALL' || p.itemCountry === country.value)
  const by = {
    new: (a, b) => b.bumpedAt - a.bumpedAt,
    reward: (a, b) => krw(b, 'reward') - krw(a, 'reward'),
    price: (a, b) => krw(a, 'itemPrice') - krw(b, 'itemPrice'),
  }[sort.value]
  // 모집 중인 글을 먼저
  return [...list].sort((a, b) => (a.status === 'OPEN' ? 0 : 1) - (b.status === 'OPEN' ? 0 : 1) || by(a, b))
})
</script>

<template>
  <button class="back" @click="router.push('/')"><Icon name="back" :size="16" />{{ t('tab.home') }}</button>

  <!-- 다른 카테고리로 바로 이동 -->
  <div class="chips cat-jump">
    <RouterLink v-for="c in CATEGORIES" :key="c.key" :to="'/c/' + c.key" replace :class="{ on: c.key === key }">
      <img :src="illust(c.illust)" alt="" />{{ catName(c.key) }}
    </RouterLink>
  </div>

  <section class="cat-head" :style="{ background: cat.tint }">
    <div>
      <h2>{{ catName(key) }}</h2>
      <p>{{ t('cat.open', { n: openCount }) }}</p>
    </div>
    <img :src="illust(cat.illust)" alt="" />
  </section>

  <div class="seg">
    <button :class="{ on: type === 'ALL' }" @click="type = 'ALL'">{{ t('filter.all') }}</button>
    <button :class="{ on: type === 'REQUEST' }" @click="type = 'REQUEST'">{{ t('type.REQUEST') }}</button>
    <button :class="{ on: type === 'OFFER' }" @click="type = 'OFFER'">{{ t('type.OFFER') }}</button>
  </div>

  <div class="chips">
    <button :class="{ on: country === 'ALL' }" @click="country = 'ALL'">{{ t('filter.allCountries') }}</button>
    <button v-for="(c, k) in COUNTRIES" :key="k" :class="{ on: country === k }" @click="country = k">
      <Flag :c="k" /> {{ t('filter.countryItems', { country: countryName(k) }) }}
    </button>
  </div>

  <div class="sort-row">
    <button v-for="s in ['new', 'reward', 'price']" :key="s" :class="{ on: sort === s }" @click="sort = s">{{ t('sort.' + s) }}</button>
  </div>

  <div class="list">
    <PostCard v-for="p in posts" :key="p.id" :post="p" />
    <div v-if="!posts.length" class="empty">
      {{ t('empty.posts') }}<br />
      <RouterLink :to="{ path: '/posts/new', query: { cat: key } }" class="btn btn-sm" style="margin-top: 10px">{{ t('cat.write') }}</RouterLink>
    </div>
  </div>
</template>
