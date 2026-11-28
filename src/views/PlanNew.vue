<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { me, addPlan } from '../store.js'
import { areaOf } from '../data/places.js'
import { fmt, currencyOf } from '../rules.js'
import { t, regionName } from '../i18n.js'
import Icon from '../components/Icon.vue'

const router = useRouter()
const area = computed(() => areaOf(me.value.country, me.value.region))
const cur = computed(() => currencyOf(me.value.country))

const title = ref('')
const days = ref(1)
const newItem = (day = 1) => ({ day, time: '', place: '', cost: null, note: '' })
const items = ref([newItem(), newItem()])
const tips = ref(['', '', ''])
const error = ref('')

const total = computed(() => items.value.reduce((s, i) => s + (Number(i.cost) || 0), 0))

function submit() {
  error.value = ''
  if (!title.value.trim()) return (error.value = t('err.title'))
  const filled = items.value
    .filter((i) => i.place.trim())
    .map((i) => ({ day: days.value === 2 ? Number(i.day) : 1, time: i.time, place: i.place.trim(), note: i.note.trim(), cost: Number(i.cost) || 0, pickId: null }))
  if (!filled.length) return (error.value = t('plan.err.items'))
  addPlan({ title: title.value.trim(), days: days.value, items: filled, tips: tips.value.map((x) => x.trim()).filter(Boolean) })
  router.replace({ path: '/r/' + area.value.key, query: { focus: 'plans' } })
}
</script>

<template>
  <button class="back" @click="router.back()"><Icon name="back" :size="16" />{{ t('back').replace('← ', '') }}</button>
  <h2 class="page-title">{{ t('plan.add') }}</h2>
  <p class="muted small seg-hint" style="margin-bottom: 14px">{{ t('plan.new.hint', { region: regionName(me.region) }) }}</p>

  <div class="card form">
    <label class="field">
      <span>{{ t('plan.f.title') }}</span>
      <input id="plan-title" v-model="title" class="input" :placeholder="t('plan.ph.title')" maxlength="40" />
    </label>

    <div class="field">
      <span>{{ t('plan.f.days') }}</span>
      <div class="chips">
        <button type="button" :class="{ on: days === 1 }" @click="days = 1">{{ t('plan.days1') }}</button>
        <button type="button" :class="{ on: days === 2 }" @click="days = 2">{{ t('plan.days2') }}</button>
      </div>
    </div>

    <div class="field">
      <span>{{ t('plan.f.items') }}</span>
      <div v-for="(i, n) in items" :key="n" class="plan-row">
        <div class="plan-row-top">
          <select v-if="days === 2" v-model.number="i.day" class="input plan-row-day">
            <option :value="1">{{ t('plan.day', { n: 1 }) }}</option>
            <option :value="2">{{ t('plan.day', { n: 2 }) }}</option>
          </select>
          <input v-model="i.time" type="time" class="input plan-row-time" :aria-label="t('plan.f.time')" />
          <input v-model="i.place" class="input" :placeholder="t('plan.f.place')" />
        </div>
        <div class="plan-row-top">
          <input v-model.number="i.cost" type="number" min="0" class="input plan-row-cost" :placeholder="t('plan.f.cost', { cur })" />
          <input v-model="i.note" class="input" :placeholder="t('plan.f.note')" />
          <button v-if="items.length > 1" type="button" class="btn btn-ghost btn-sm" @click="items.splice(n, 1)">{{ t('plan.remove') }}</button>
        </div>
      </div>
      <button type="button" class="btn btn-ghost btn-sm" @click="items.push(newItem(days))"><Icon name="plus" :size="14" />{{ t('plan.addItem') }}</button>
    </div>

    <div class="notice">{{ t('plan.total') }} <b>{{ fmt(total, cur) }}</b></div>

    <div class="field">
      <span>{{ t('plan.f.tips') }}</span>
      <input v-for="(tip, n) in tips" :key="n" v-model="tips[n]" class="input" style="margin-bottom: 6px" :placeholder="t('plan.ph.tip')" />
    </div>

    <p v-if="error" class="error">{{ error }}</p>
    <button class="btn btn-block" @click="submit">{{ t('plan.submit') }}</button>
  </div>
</template>
