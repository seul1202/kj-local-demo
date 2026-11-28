<script setup>
import { ref, computed, nextTick, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  state, me, tradeById, postById, userById, payTrade, uploadReceipt, shipTrade,
  confirmReceive, disputeTrade, sendMessage, addReview, resizeImage,
} from '../store.js'
import { fmt, GRADES } from '../rules.js'
import { TRADE_STEPS, CARRIERS } from '../data/constants.js'
import { t, tx, uname, gradeLabel, carrierName, messageText, timeAgo, regionName, countryName } from '../i18n.js'
import Icon from '../components/Icon.vue'
import { illust } from '../illust.js'
import { areaOf } from '../data/places.js'
import { askConfirm, askText, notify } from '../dialog.js'
import Thumb from '../components/Thumb.vue'
import Avatar from '../components/Avatar.vue'

const route = useRoute()
const router = useRouter()
const tr = computed(() => tradeById(route.params.id))
const post = computed(() => tr.value && postById(tr.value.postId))
const isBuyer = computed(() => tr.value && tr.value.buyerId === me.value.id)
const isAgent = computed(() => tr.value && tr.value.agentId === me.value.id)
const other = computed(() => tr.value && userById(isBuyer.value ? tr.value.agentId : tr.value.buyerId))
const otherName = computed(() => uname(other.value))
const agent = computed(() => tr.value && userById(tr.value.agentId))
const buyer = computed(() => tr.value && userById(tr.value.buyerId))
const stepIndex = computed(() => TRADE_STEPS.indexOf(tr.value.status))
const stepAt = (key) => tr.value.history.find((h) => h.status === key)?.at

// 결제
const paying = ref(false)
const payMethod = ref('card')
function pay() {
  payTrade(tr.value.id)
  paying.value = false
}

// 영수증
const receipt = ref(null)
async function onReceipt(e) {
  const f = e.target.files[0]
  if (f) receipt.value = await resizeImage(f, 480)
}

// 발송 (보내는 사람 나라의 우편을 기본값으로)
const carrier = ref(userById(tradeById(route.params.id)?.agentId)?.country === 'JP' ? '일본우편 EMS' : '우체국 EMS')
const tracking = ref('')
function ship() {
  if (!tracking.value.trim()) return notify(t('alert.tracking'))
  shipTrade(tr.value.id, carrier.value, tracking.value.trim())
}

async function receive() {
  if (await askConfirm(t('confirm.receive'))) confirmReceive(tr.value.id)
}
async function dispute() {
  const reason = await askText(t('prompt.dispute'))
  if (reason && reason.trim()) disputeTrade(tr.value.id, reason.trim())
}

// 후기
const myReview = computed(() => state.reviews.find((r) => r.tradeId === tr.value.id && r.writerId === me.value.id))
const theirReview = computed(() => state.reviews.find((r) => r.tradeId === tr.value.id && r.writerId !== me.value.id))
const rating = ref(5)
const comment = ref('')
function review() {
  addReview(tr.value.id, rating.value, comment.value.trim() || t('review.default'))
}

// 채팅
const messages = computed(() => state.messages.filter((m) => m.tradeId === tr.value.id))
const text = ref('')
const chatEnd = ref(null)
function send() {
  if (!text.value.trim()) return
  sendMessage(tr.value.id, text.value.trim())
  text.value = ''
}
const scrollChat = () => nextTick(() => chatEnd.value?.scrollIntoView({ block: 'nearest' }))
watch(() => messages.value.length, scrollChat)
onMounted(scrollChat)
</script>

<template>
  <div v-if="!tr" class="empty">{{ t('notFound.trade') }}</div>
  <div v-else-if="!isBuyer && !isAgent" class="empty">
    {{ t('trade.noAccess') }}<br /><span class="small muted">{{ t('trade.switchHint') }}</span>
  </div>
  <template v-else>
    <button class="back" @click="router.back()"><Icon name="back" :size="16" />{{ t('back').replace('← ', '') }}</button>

    <RouterLink :to="'/posts/' + post.id" class="card trade-post">
      <Thumb :post="post" :size="56" />
      <div>
        <div class="postcard-title">{{ tx(post.title) }}</div>
        <span class="tag" :class="'tag-t-' + tr.status">{{ t('trade.' + tr.status) }}</span>
        <span class="muted small"> {{ t('trade.iam') }} <b>{{ t(isBuyer ? 'role.buyer' : 'role.agent') }}</b></span>
      </div>
    </RouterLink>

    <!-- 진행 단계 -->
    <div class="card">
      <div class="route">
        <div>
          <small>FROM</small>
          <RouterLink :to="'/users/' + agent.id"><b>{{ uname(agent) }}</b></RouterLink>
          <div class="muted small">{{ countryName(agent.country) }} {{ regionName(agent.region) }}</div>
        </div>
        <div class="arrow"><Icon name="truck" :size="22" /></div>
        <div>
          <small>TO</small>
          <RouterLink :to="'/users/' + buyer.id"><b>{{ uname(buyer) }}</b></RouterLink>
          <div class="muted small">{{ countryName(buyer.country) }} {{ regionName(buyer.region) }}</div>
        </div>
      </div>
      <ol class="stepper">
        <li v-for="(s, i) in TRADE_STEPS" :key="s" :class="{ done: i <= stepIndex, now: i === stepIndex }">
          <i><Icon v-if="i < stepIndex || tr.status === 'DONE'" name="check" :size="14" :stroke="3" /><template v-else>{{ i + 1 }}</template></i>
          <span>{{ t('step.' + s) }}</span>
          <small v-if="stepAt(s)">{{ timeAgo(stepAt(s)) }}</small>
        </li>
      </ol>

      <div v-if="tr.status === 'DISPUTE'" class="notice warn"><Icon name="alert" :size="15" /> {{ t('dispute.banner') }}</div>

      <!-- 다음 할 일 -->
      <div class="next">
        <template v-if="tr.status === 'MATCHED'">
          <template v-if="isBuyer">
            <p v-html="t('next.pay')"></p>
            <div v-if="paying" class="pay-box">
              <div class="chips">
                <button v-for="m in ['card', 'easy', 'bank']" :key="m" :class="{ on: payMethod === m }" @click="payMethod = m">{{ t('pay.' + m) }}</button>
              </div>
              <p class="muted small">{{ t('pay.mock') }}</p>
              <button class="btn btn-block" @click="pay">{{ t('btn.payAmount', { amount: fmt(tr.buyerTotalConverted, tr.buyerCurrency) }) }}</button>
            </div>
            <button v-else class="btn btn-block" @click="paying = true">{{ t('btn.pay', { amount: fmt(tr.buyerTotalConverted, tr.buyerCurrency) }) }}</button>
          </template>
          <p v-else class="muted"><Icon name="clock" :size="15" />{{ t('wait.pay', { name: otherName }) }}</p>
        </template>

        <template v-else-if="tr.status === 'PAID'">
          <template v-if="isAgent">
            <p v-html="t('next.receipt')"></p>
            <div class="photo-row">
              <div class="photo-box"><img v-if="receipt" :src="receipt" alt="" /><Icon v-else name="receipt" :size="24" /></div>
              <input type="file" accept="image/*" @change="onReceipt" />
            </div>
            <button class="btn btn-block" @click="uploadReceipt(tr.id, receipt)">{{ t(receipt ? 'btn.receipt' : 'btn.receiptSkip') }}</button>
          </template>
          <p v-else class="muted"><Icon name="bag" :size="15" />{{ t('wait.buy', { name: otherName }) }}</p>
        </template>

        <template v-else-if="tr.status === 'PURCHASED'">
          <template v-if="isAgent">
            <p v-html="t('next.ship')"></p>
            <div class="row2">
              <select v-model="carrier" class="input"><option v-for="c in CARRIERS" :key="c" :value="c">{{ carrierName(c) }}</option></select>
              <input v-model="tracking" class="input" :placeholder="t('ph.tracking')" />
            </div>
            <button class="btn btn-block" @click="ship">{{ t('btn.ship') }}</button>
          </template>
          <p v-else class="muted"><Icon name="package" :size="15" />{{ t('wait.ship', { name: otherName }) }}</p>
        </template>

        <template v-else-if="tr.status === 'SHIPPED'">
          <p class="muted small"><Icon name="truck" :size="15" /> {{ carrierName(tr.carrier) }} · {{ tr.trackingNumber }}</p>
          <button v-if="isBuyer" class="btn btn-block" @click="receive">{{ t('btn.receive') }}</button>
          <p v-else class="muted">{{ t('wait.receive') }}</p>
        </template>

        <template v-else-if="tr.status === 'DONE'">
          <p class="done-line"><Icon name="party" :size="17" />{{ t('done') }} <span v-if="isAgent" class="muted">{{ t('done.payout', { amount: fmt(tr.agentPayout, tr.currency) }) }}</span></p>
          <div v-if="!myReview" class="review-box">
            <b>{{ t('review.ask', { name: otherName }) }}</b>
            <div class="stars">
              <button v-for="n in 5" :key="n" :class="{ on: n <= rating }" @click="rating = n"><Icon name="star" :size="26" :stroke="1" /></button>
            </div>
            <textarea v-model="comment" class="input" rows="2" :placeholder="t('ph.review')"></textarea>
            <button class="btn btn-block" @click="review">{{ t('btn.review') }}</button>
          </div>
          <div v-else class="review-item"><b>{{ t('review.mine') }}</b> <span class="stars-text">{{ '★'.repeat(myReview.rating) }}</span><p>{{ tx(myReview.comment) }}</p></div>
          <RouterLink :to="{ path: '/r/' + areaOf(post.itemCountry, post.region).key, query: { focus: 'plans' } }" class="visit-card">
            <img :src="illust(areaOf(post.itemCountry, post.region).illust)" alt="" />
            <div>
              <b>{{ t('trade.visit', { region: regionName(post.region) }) }}</b>
              <span>{{ t('trade.visitSub') }} →</span>
            </div>
          </RouterLink>
          <div v-if="theirReview" class="review-item"><b>{{ t('review.theirs', { name: otherName }) }}</b> <span class="stars-text">{{ '★'.repeat(theirReview.rating) }}</span><p>{{ tx(theirReview.comment) }}</p></div>
        </template>
      </div>

      <div v-if="tr.receiptImage" class="receipt">
        <span class="muted small">{{ t('receipt.label') }}</span>
        <img :src="tr.receiptImage" alt="" />
      </div>

      <button v-if="!['DONE', 'DISPUTE'].includes(tr.status)" class="link-danger" @click="dispute"><Icon name="alert" :size="14" />{{ t('link.dispute') }}</button>
    </div>

    <!-- 금액 -->
    <div class="card">
      <h3>{{ t('amounts.title') }}</h3>
      <table class="amounts">
        <tr><td>{{ t('a.itemPrice') }}</td><td>{{ fmt(tr.itemPrice, tr.currency) }}</td></tr>
        <tr><td>{{ t('a.shipping') }}</td><td>{{ fmt(tr.shippingFee, tr.currency) }}</td></tr>
        <tr><td>{{ t('a.reward') }}</td><td>{{ fmt(tr.reward, tr.currency) }}</td></tr>
        <template v-if="isBuyer">
          <tr><td>{{ t('a.buyerFee') }}</td><td>{{ fmt(tr.buyerFee, tr.currency) }}</td></tr>
          <tr class="total">
            <td>{{ t('a.payTotal') }}</td>
            <td>{{ fmt(tr.buyerTotalConverted, tr.buyerCurrency) }}
              <div v-if="tr.currency !== tr.buyerCurrency" class="muted small">= {{ fmt(tr.buyerTotal, tr.currency) }}</div>
            </td>
          </tr>
        </template>
        <template v-else>
          <tr>
            <td>{{ t('a.agentFee', { grade: gradeLabel(GRADES[tr.agentGradeAtStart]), p: Math.round(tr.agentFeeRate * 100) }) }}</td>
            <td>-{{ fmt(tr.agentFee, tr.currency) }}</td>
          </tr>
          <tr class="total"><td>{{ t('a.payout') }}</td><td>{{ fmt(tr.agentPayout, tr.currency) }}</td></tr>
        </template>
      </table>
      <p class="muted small">{{ t('a.feeNote') }}</p>
    </div>

    <!-- 채팅 -->
    <div class="card chat">
      <h3>{{ t('chat.title') }}</h3>
      <div class="chat-list">
        <template v-for="m in messages" :key="m.id">
          <div v-if="!m.senderId" class="msg-system">{{ messageText(m) }}</div>
          <div v-else class="msg" :class="{ mine: m.senderId === me.id }">
            <Avatar v-if="m.senderId !== me.id" :user="userById(m.senderId)" :size="28" />
            <div>
              <div class="msg-bubble">{{ messageText(m) }}</div>
              <div class="msg-time">{{ timeAgo(m.createdAt) }}</div>
            </div>
          </div>
        </template>
        <div ref="chatEnd"></div>
      </div>
      <form class="chat-input" @submit.prevent="send">
        <input v-model="text" class="input" :placeholder="t('ph.chat')" />
        <button class="btn">{{ t('btn.send') }}</button>
      </form>
    </div>
  </template>
</template>
