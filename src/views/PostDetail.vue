<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  state, me, postById, userById, applicationsOf, tradeOfPost, canApply, applyToPost,
  selectApplicant, bumpPost, closePost, subtotalKRW,
} from '../store.js'
import { fmt, currencyOf, convert, gradeOf, userStats, BUYER_FEE_RATE } from '../rules.js'
import { categoryOf } from '../data/constants.js'
import { t, tx, uname, regionName, countryName, catName, timeAgo } from '../i18n.js'
import Flag from '../components/Flag.vue'
import UserChip from '../components/UserChip.vue'
import { areaOf } from '../data/places.js'
import { askConfirm } from '../dialog.js'
import Thumb from '../components/Thumb.vue'
import Icon from '../components/Icon.vue'

const route = useRoute()
const router = useRouter()
const post = computed(() => postById(route.params.id))
const author = computed(() => post.value && userById(post.value.authorId))
const isMine = computed(() => post.value && post.value.authorId === me.value.id)
const cur = computed(() => post.value && currencyOf(post.value.itemCountry))
const myCur = computed(() => currencyOf(me.value.country))
const subtotal = computed(() => post.value.itemPrice + post.value.shippingFee + post.value.reward)
const buyerTotal = computed(() => Math.round(subtotal.value * (1 + BUYER_FEE_RATE)))
const trade = computed(() => post.value && tradeOfPost(post.value.id))
const isParticipant = computed(() => trade.value && [trade.value.buyerId, trade.value.agentId].includes(me.value.id))
const apply = computed(() => canApply(post.value, me.value))
const myApp = computed(() => applicationsOf(post.value.id).find((a) => a.userId === me.value.id))
const myFee = computed(() => gradeOf(state, me.value).fee)

// 지원자 정렬: 등급 우대(마스터 > 단골 = 새싹 > 이웃) → 평점 → 먼저 지원한 순
const applicants = computed(() =>
  applicationsOf(post.value.id)
    .map((a) => {
      const u = userById(a.userId)
      return { a, u, g: gradeOf(state, u), s: userStats(state, u.id) }
    })
    .sort((x, y) => y.g.rank - x.g.rank || (y.s.rating ?? 0) - (x.s.rating ?? 0) || x.a.createdAt - y.a.createdAt),
)

const message = ref('')
function doApply() {
  applyToPost(post.value.id, message.value.trim() || t('apply.default.' + post.value.type))
  message.value = ''
}
async function choose(item) {
  const role = t(post.value.type === 'REQUEST' ? 'role.agent' : 'role.buyer')
  if (!(await askConfirm(t('confirm.select', { name: uname(item.u), role })))) return
  const tr = selectApplicant(item.a.id)
  router.push('/trades/' + tr.id)
}
async function close() {
  if (await askConfirm(t('confirm.close'))) closePost(post.value.id)
}
</script>

<template>
  <div v-if="!post" class="empty">{{ t('notFound.post') }} <RouterLink to="/">{{ t('toHome') }}</RouterLink></div>
  <template v-else>
    <button class="back" @click="router.back()"><Icon name="back" :size="16" />{{ t('back').replace('← ', '') }}</button>

    <div class="detail-hero">
      <Thumb :post="post" :size="150" />
    </div>

    <div class="card">
      <div class="author-row"><UserChip :user="author" /></div>
      <div class="tags">
        <span class="tag" :class="'tag-' + post.status">{{ t('post.' + post.status) }}</span>
        <span v-if="post.regionLimited" class="tag tag-limited">{{ t('limited') }}</span>
      </div>
      <h2 class="detail-title">{{ tx(post.title) }}</h2>
      <p class="muted small meta">{{ t('type.' + post.type) }} · {{ catName(post.category) }} · <Flag :c="post.itemCountry" /> <RouterLink :to="'/r/' + areaOf(post.itemCountry, post.region).key" class="region-link">{{ countryName(post.itemCountry) }} {{ regionName(post.region) }}</RouterLink> · {{ timeAgo(post.createdAt) }}</p>
      <p class="desc">{{ tx(post.description) || t('desc.none') }}</p>

      <table class="amounts">
        <tr><td>{{ t('a.itemPrice') }}</td><td>{{ fmt(post.itemPrice, cur) }}</td></tr>
        <tr><td>{{ t('a.shippingEst') }}</td><td>{{ fmt(post.shippingFee, cur) }}</td></tr>
        <tr><td>{{ t('a.reward') }}</td><td>{{ fmt(post.reward, cur) }}</td></tr>
        <tr><td>{{ t('a.buyerFee') }}</td><td>{{ fmt(buyerTotal - subtotal, cur) }}</td></tr>
        <tr class="total">
          <td>{{ t('a.buyerTotal') }}</td>
          <td>
            {{ fmt(buyerTotal, cur) }}
            <div v-if="cur !== myCur" class="muted small">≈ {{ fmt(convert(buyerTotal, cur, myCur), myCur) }}</div>
          </td>
        </tr>
      </table>
    </div>

    <!-- 거래가 시작된 글 -->
    <div v-if="trade" class="card">
      <template v-if="isParticipant">
        <p>{{ t('detail.inTrade') }}</p>
        <RouterLink :to="'/trades/' + trade.id" class="btn btn-block">{{ t('btn.viewTrade') }}</RouterLink>
      </template>
      <p v-else class="muted">{{ t('detail.otherTrade') }}</p>
    </div>

    <!-- 글쓴이: 지원자 선택 -->
    <div v-else-if="isMine" class="card">
      <div class="card-head">
        <h3>{{ t('applicants.' + post.type, { n: applicants.length }) }}</h3>
        <span class="muted small">{{ t('applicants.sort') }}</span>
      </div>
      <div v-if="!applicants.length" class="empty small">{{ t('applicants.none') }}</div>
      <div v-for="item in applicants" :key="item.a.id" class="applicant">
        <UserChip :user="item.u" :size="38" />
        <p class="bubble">{{ tx(item.a.message) }}</p>
        <div class="applicant-foot">
          <span class="muted small">
            {{ timeAgo(item.a.createdAt) }}
            <template v-if="post.type === 'REQUEST'">
              · {{ t('app.fee', { p: Math.round(item.g.fee * 100) }) }}
              <b v-if="item.u.region === post.region" class="same-region"><Icon name="pin" :size="13" />{{ t('app.sameRegion') }}</b>
            </template>
          </span>
          <button v-if="post.status === 'OPEN'" class="btn btn-ghost btn-sm" @click="choose(item)">{{ t('btn.select') }}</button>
        </div>
      </div>
      <div v-if="post.status === 'OPEN'" class="owner-actions">
        <button class="btn btn-ghost btn-sm" @click="bumpPost(post.id)"><Icon name="up" :size="15" />{{ t('btn.bump') }} <small>{{ t('bump.note') }}</small></button>
        <button class="btn btn-ghost btn-sm" @click="close">{{ t('btn.close') }}</button>
      </div>
    </div>

    <!-- 다른 사람: 지원하기 -->
    <div v-else class="card">
      <template v-if="myApp">
        <p class="done-line"><Icon name="check" :size="16" :stroke="2.6" />{{ t('applied') }} <span class="muted">{{ t('applied.wait', { name: uname(author) }) }}</span></p>
        <p class="bubble">{{ tx(myApp.message) }}</p>
      </template>
      <template v-else-if="apply.ok">
        <h3>{{ t('apply.title.' + post.type) }}</h3>
        <textarea v-model="message" class="input" rows="3" :placeholder="t('apply.ph.' + post.type)"></textarea>
        <p v-if="post.type === 'REQUEST'" class="muted small">
          {{ t('apply.fee', { p: Math.round(myFee * 100), amount: fmt(subtotal - Math.round(subtotal * myFee), cur) }) }}
        </p>
      </template>
      <p v-else class="muted">
        <Icon name="alert" :size="15" /> {{ t('reason.' + apply.reason) }}
        <span v-if="apply.reason === 'newbie'">{{ t('reason.amount', { amount: fmt(convert(subtotalKRW(post), 'KRW', myCur), myCur) }) }}</span>
      </p>
    </div>
    <div v-if="!trade && !isMine && !myApp && apply.ok" class="cta-bar">
      <div class="price">
        <small>{{ t('detail.total') }}</small>
        <b>{{ fmt(buyerTotal, cur) }}</b>
        <span v-if="cur !== myCur" class="muted small"> ≈ {{ fmt(convert(buyerTotal, cur, myCur), myCur) }}</span>
      </div>
      <button class="btn" @click="doApply">{{ t('btn.apply.' + post.type) }}</button>
    </div>
  </template>
</template>
