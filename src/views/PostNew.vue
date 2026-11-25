<script setup>
import { ref, computed, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { me, createPost, resizeImage } from '../store.js'
import { CATEGORIES, COUNTRIES } from '../data/constants.js'
import { fmt, currencyOf, convert, BUYER_FEE_RATE } from '../rules.js'
import { t, regionName, countryName, catName } from '../i18n.js'
import Icon from '../components/Icon.vue'

const router = useRouter()
const route = useRoute()
const other = me.value.country === 'KR' ? 'JP' : 'KR'

const q = route.query
const type = ref(q.type === 'OFFER' ? 'OFFER' : 'REQUEST')
const title = ref(q.title || '')
const category = ref(CATEGORIES.some((c) => c.key === route.query.cat) ? route.query.cat : '굿즈')
const itemCountry = ref(COUNTRIES[q.country] ? q.country : other)
const region = ref(COUNTRIES[itemCountry.value].regions.includes(q.region) ? q.region : COUNTRIES[itemCountry.value].regions[0])
const regionLimited = ref(true)
const itemPrice = ref(null)
const shippingFee = ref(null)
const reward = ref(null)
const description = ref('')
const image = ref(null)
const foodAgree = ref(false)
const error = ref('')

// 사다드려요는 내가 사는 나라 · 지역 상품만
watch(type, (v) => {
  if (v === 'OFFER') {
    itemCountry.value = me.value.country
    region.value = me.value.region
  } else {
    itemCountry.value = other
    region.value = COUNTRIES[other].regions[0]
  }
})
watch(itemCountry, (c) => {
  if (!COUNTRIES[c].regions.includes(region.value)) region.value = COUNTRIES[c].regions[0]
})

const cur = computed(() => currencyOf(itemCountry.value))
const myCur = computed(() => currencyOf(me.value.country))
const subtotal = computed(() => (Number(itemPrice.value) || 0) + (Number(shippingFee.value) || 0) + (Number(reward.value) || 0))
const buyerTotal = computed(() => Math.round(subtotal.value * (1 + BUYER_FEE_RATE)))
const empty = (v) => v === null || v === '' || Number(v) < 0

async function onFile(e) {
  const f = e.target.files[0]
  if (f) image.value = await resizeImage(f)
}

function submit() {
  error.value = ''
  if (!title.value.trim()) return (error.value = t('err.title'))
  if (!(itemPrice.value > 0)) return (error.value = t('err.price'))
  if (empty(shippingFee.value)) return (error.value = t('err.shipping'))
  if (empty(reward.value)) return (error.value = t('err.reward'))
  if (category.value === '가공식품' && !foodAgree.value) return (error.value = t('err.food'))
  const p = createPost({
    type: type.value,
    title: title.value.trim(),
    category: category.value,
    itemCountry: itemCountry.value,
    region: region.value,
    regionLimited: regionLimited.value,
    itemPrice: Number(itemPrice.value),
    shippingFee: Number(shippingFee.value),
    reward: Number(reward.value),
    description: description.value.trim(),
    image: image.value,
  })
  router.push('/posts/' + p.id)
}
</script>

<template>
  <h2 class="page-title">{{ t('new.title') }}</h2>

  <div class="seg">
    <button :class="{ on: type === 'REQUEST' }" @click="type = 'REQUEST'"><Icon name="hand" :size="17" />{{ t('type.REQUEST') }}</button>
    <button :class="{ on: type === 'OFFER' }" @click="type = 'OFFER'"><Icon name="bag" :size="17" />{{ t('type.OFFER') }}</button>
  </div>
  <p class="muted small seg-hint">{{ t('new.hint.' + type, { region: regionName(me.region) }) }}</p>

  <div class="card form">
    <label class="field">
      <span>{{ t('f.photo') }}</span>
      <div class="photo-row">
        <div class="photo-box">
          <img v-if="image" :src="image" alt="" />
          <Icon v-else name="camera" :size="24" />
        </div>
        <input type="file" accept="image/*" @change="onFile" />
      </div>
    </label>

    <label class="field">
      <span>{{ t('f.title') }}</span>
      <input v-model="title" class="input" :placeholder="t('ph.title.' + type)" maxlength="60" />
    </label>

    <div class="field">
      <span>{{ t('f.category') }}</span>
      <div class="chips wrap">
        <button v-for="c in CATEGORIES" :key="c.key" type="button" :class="{ on: category === c.key }" @click="category = c.key">
          <Icon :name="c.icon" :size="15" />{{ catName(c.key) }}
        </button>
      </div>
    </div>

    <div v-if="category === '가공식품'" class="notice warn">
      <b>{{ t('food.title') }}</b>
      <ul>
        <li v-for="r in t('food.rules')" :key="r">{{ r }}</li>
      </ul>
      <label class="check"><input v-model="foodAgree" type="checkbox" /> {{ t('food.agree') }}</label>
    </div>

    <div class="row2">
      <label class="field">
        <span>{{ t('f.itemCountry') }}</span>
        <select v-model="itemCountry" class="input" :disabled="type === 'OFFER'">
          <option v-for="(c, k) in COUNTRIES" :key="k" :value="k">{{ countryName(k) }}</option>
        </select>
      </label>
      <label class="field">
        <span>{{ t('f.region') }}</span>
        <select v-model="region" class="input" :disabled="type === 'OFFER'">
          <option v-for="r in COUNTRIES[itemCountry].regions" :key="r" :value="r">{{ regionName(r) }}</option>
        </select>
      </label>
    </div>
    <label class="check small"><input v-model="regionLimited" type="checkbox" /> {{ t('f.limited') }}</label>

    <div class="row3">
      <label class="field">
        <span>{{ t('f.itemPrice', { cur }) }}</span>
        <input v-model.number="itemPrice" type="number" min="0" class="input" placeholder="0" />
      </label>
      <label class="field">
        <span>{{ t('f.shipping') }}</span>
        <input v-model.number="shippingFee" type="number" min="0" class="input" placeholder="0" />
      </label>
      <label class="field">
        <span>{{ t('f.reward') }}</span>
        <input v-model.number="reward" type="number" min="0" class="input" placeholder="0" />
      </label>
    </div>

    <div v-if="subtotal" class="notice">
      {{ t('preview.total') }}
      <b>{{ fmt(buyerTotal, cur) }}</b>
      <span v-if="cur !== myCur" class="muted"> (≈ {{ fmt(convert(buyerTotal, cur, myCur), myCur) }})</span>
      <div class="muted small">{{ t('preview.note') }}</div>
    </div>

    <label class="field">
      <span>{{ t('f.desc') }}</span>
      <textarea v-model="description" class="input" rows="5" :placeholder="t('ph.desc')"></textarea>
    </label>

    <p v-if="error" class="error">{{ error }}</p>
    <button class="btn btn-block" @click="submit">{{ t('btn.submit') }}</button>
  </div>
</template>
