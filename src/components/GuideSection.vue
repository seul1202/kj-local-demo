<script setup>
import { GRADES, BUYER_FEE_RATE, JPY_TO_KRW } from '../rules.js'
import { t, gradeLabel } from '../i18n.js'

const order = ['sprout', 'neighbor', 'regular', 'master']
</script>

<template>
  <h3 id="guide" class="section-title">{{ t('guide.title') }}</h3>

  <div class="card">
    <h3>{{ t('guide.h1') }}</h3>
    <table class="grade-table">
      <thead><tr><th>{{ t('th.grade') }}</th><th>{{ t('th.cond') }}</th><th>{{ t('th.fee') }}</th></tr></thead>
      <tbody>
        <tr v-for="k in order" :key="k">
          <td><b>{{ gradeLabel(GRADES[k]) }}</b></td>
          <td class="small">{{ t('gdesc.' + k) }}</td>
          <td><b>{{ Math.round(GRADES[k].fee * 100) }}%</b></td>
        </tr>
      </tbody>
    </table>
    <ul class="small">
      <li>{{ t('guide.l1') }}</li>
      <li v-html="t('guide.l2')"></li>
      <li>{{ t('guide.l3', { p: Math.round(BUYER_FEE_RATE * 100) }) }}</li>
      <li>{{ t('guide.l4') }}</li>
    </ul>
  </div>

  <div class="card">
    <h3>{{ t('guide.newbieTitle') }}</h3>
    <ul class="small">
      <li v-html="t('guide.n1')"></li>
      <li v-html="t('guide.n2')"></li>
      <li v-html="t('guide.n3')"></li>
    </ul>
  </div>

  <div class="card">
    <h3>{{ t('guide.safeTitle') }}</h3>
    <ul class="small">
      <li>{{ t('guide.s1') }}</li>
      <li>{{ t('guide.s2') }}</li>
      <li>{{ t('guide.s3') }}</li>
      <li>{{ t('guide.s4', { rate: JPY_TO_KRW }) }}</li>
    </ul>
  </div>

  <div class="card">
    <h3>{{ t('guide.foodTitle') }}</h3>
    <ul class="small"><li v-for="r in t('food.rules')" :key="r">{{ r }}</li></ul>
  </div>
</template>
