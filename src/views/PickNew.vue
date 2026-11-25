<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { me, addPick, resizeImage } from '../store.js'
import { areaOf, PICK_KINDS } from '../data/places.js'
import { currencyOf } from '../rules.js'
import { t, tx, regionName } from '../i18n.js'
import { illust } from '../illust.js'
import Icon from '../components/Icon.vue'

const router = useRouter()
const area = computed(() => areaOf(me.value.country, me.value.region))
const cur = computed(() => currencyOf(me.value.country))

const kind = ref('item')
const title = ref('')
const desc = ref('')
const image = ref(null)
const canBuy = ref(true)
const itemPrice = ref(null)
const shippingFee = ref(null)
const reward = ref(null)
const error = ref('')

async function onFile(e) {
  const f = e.target.files[0]
  if (f) image.value = await resizeImage(f)
}

function submit() {
  error.value = ''
  if (!title.value.trim()) return (error.value = t('err.title'))
  const buy = kind.value !== 'spot' && canBuy.value
  if (buy && !(itemPrice.value > 0)) return (error.value = t('err.price'))
  const offer = buy
    ? {
        title: t('pick.offerTitle', { title: title.value.trim() }),
        category: kind.value === 'food' ? '가공식품' : '굿즈',
        itemPrice: Number(itemPrice.value),
        shippingFee: Number(shippingFee.value) || 0,
        reward: Number(reward.value) || 0,
      }
    : null
  addPick({ kind: kind.value, title: title.value.trim(), desc: desc.value.trim(), image: image.value }, offer)
  router.replace('/r/' + area.value.key)
}
</script>

<template>
  <button class="back" @click="router.back()"><Icon name="back" :size="16" />{{ t('back').replace('← ', '') }}</button>
  <h2 class="page-title">{{ t('pick.add') }}</h2>
  <p class="muted small seg-hint" style="margin-bottom: 14px">{{ t('pick.new.hint', { region: regionName(me.region) }) }}</p>

  <div class="card form">
    <div class="field">
      <span>{{ t('pick.f.kind') }}</span>
      <div class="kind-pick">
        <button v-for="(ill, k) in PICK_KINDS" :key="k" type="button" :class="{ on: kind === k }" @click="kind = k">
          <img :src="illust(ill)" alt="" />{{ t('pick.kind.' + k) }}
        </button>
      </div>
    </div>

    <label class="field">
      <span>{{ t('f.photo') }}</span>
      <div class="photo-row">
        <div class="photo-box"><img v-if="image" :src="image" alt="" /><Icon v-else name="camera" :size="24" /></div>
        <input type="file" accept="image/*" @change="onFile" />
      </div>
    </label>

    <label class="field">
      <span>{{ t('pick.f.title') }}</span>
      <input v-model="title" class="input" :placeholder="t('pick.ph.title')" maxlength="40" />
    </label>

    <label class="field">
      <span>{{ t('pick.f.desc') }}</span>
      <textarea v-model="desc" class="input" rows="3" :placeholder="t('pick.ph.desc')"></textarea>
    </label>

    <!-- 자랑 → 대리구매 -->
    <div v-if="kind !== 'spot'" class="offer-box" :class="{ on: canBuy }">
      <label class="check"><input v-model="canBuy" type="checkbox" /> <b>{{ t('pick.f.offer') }}</b></label>
      <p class="muted small">{{ t('pick.f.offerSub') }}</p>
      <div v-if="canBuy" class="row3">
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
    </div>

    <p v-if="error" class="error">{{ error }}</p>
    <button class="btn btn-block" @click="submit">{{ t('pick.submit') }}</button>
  </div>
</template>
