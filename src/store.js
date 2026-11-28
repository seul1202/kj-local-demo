// 시연용 상태 저장소: 브라우저 localStorage에 저장된다.
import { reactive, watch, computed } from 'vue'
import { createSeed } from './data/seed.js'
import {
  gradeOf, currencyOf, calcAmounts, toKRW, isNewbie, NEWBIE_LIMIT_KRW,
} from './rules.js'

const KEY = 'sadaju-demo-v5'

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY))
  } catch {
    return null
  }
}

export const state = reactive(load() || createSeed())

watch(state, (s) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(s))
  } catch {
    console.warn('브라우저 저장 공간이 부족해요. / ブラウザの保存容量が足りません。')
  }
}, { deep: true })

const uid = (p) => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6)

export const me = computed(() => state.users.find((u) => u.id === state.currentUserId))
export const userById = (id) => state.users.find((u) => u.id === id)
export const postById = (id) => state.posts.find((p) => p.id === id)
export const tradeById = (id) => state.trades.find((t) => t.id === id)
export const tradeOfPost = (postId) => state.trades.find((t) => t.postId === postId)
export const applicationsOf = (postId) => state.applications.filter((a) => a.postId === postId)

export function switchUser(id) {
  state.currentUserId = id
}

export function resetDemo() {
  const fresh = createSeed()
  for (const k of Object.keys(fresh)) state[k] = fresh[k]
}

export function subtotalKRW(post) {
  return toKRW(post.itemPrice + post.shippingFee + post.reward, currencyOf(post.itemCountry))
}

export function createPost(data) {
  const now = Date.now()
  const post = {
    id: uid('p'),
    authorId: me.value.id,
    status: 'OPEN',
    createdAt: now,
    bumpedAt: now,
    ...data,
  }
  state.posts.push(post)
  return post
}

export function bumpPost(postId) {
  postById(postId).bumpedAt = Date.now()
}

export function closePost(postId) {
  const post = postById(postId)
  post.status = 'CLOSED'
  applicationsOf(postId).forEach((a) => { if (a.status === 'WAITING') a.status = 'REJECTED' })
}

// 지원 가능 여부 + 이유
export function canApply(post, user) {
  if (post.status !== 'OPEN') return { ok: false, reason: 'notOpen' }
  if (post.authorId === user.id) return { ok: false, reason: 'mine' }
  if (applicationsOf(post.id).some((a) => a.userId === user.id)) {
    return { ok: false, reason: 'applied' }
  }
  if (post.type === 'REQUEST') {
    if (user.country !== post.itemCountry) {
      return { ok: false, reason: 'country' }
    }
    if (isNewbie(user) && subtotalKRW(post) > NEWBIE_LIMIT_KRW) {
      return { ok: false, reason: 'newbie' }
    }
  }
  return { ok: true }
}

export function applyToPost(postId, message) {
  state.applications.push({
    id: uid('a'),
    postId,
    userId: me.value.id,
    message,
    status: 'WAITING',
    createdAt: Date.now(),
  })
}

function addMessage(tradeId, senderId, text) {
  state.messages.push({ id: uid('m'), tradeId, senderId, text, createdAt: Date.now() })
}

function addSys(tradeId, sys, params = {}) {
  state.messages.push({ id: uid('m'), tradeId, senderId: null, sys, params, createdAt: Date.now() })
}

function setStatus(trade, status, sys, params) {
  trade.status = status
  trade.history.push({ status, at: Date.now() })
  addSys(trade.id, sys, params)
}

// 글쓴이가 지원자를 선택하면 거래가 만들어진다
export function selectApplicant(appId) {
  const app = state.applications.find((a) => a.id === appId)
  const post = postById(app.postId)
  const buyerId = post.type === 'REQUEST' ? post.authorId : app.userId
  const agentId = post.type === 'REQUEST' ? app.userId : post.authorId
  const agent = userById(agentId)
  const buyer = userById(buyerId)
  const grade = gradeOf(state, agent)
  const currency = currencyOf(post.itemCountry)
  const buyerCurrency = currencyOf(buyer.country)
  const base = {
    itemPrice: post.itemPrice,
    shippingFee: post.shippingFee,
    reward: post.reward,
    currency,
    agentFeeRate: grade.fee,
    buyerCurrency,
  }
  const trade = {
    id: uid('t'),
    postId: post.id,
    buyerId,
    agentId,
    ...base,
    agentGradeAtStart: grade.key,
    ...calcAmounts(base),
    status: 'MATCHED',
    history: [{ status: 'MATCHED', at: Date.now() }],
    receiptImage: null,
    carrier: '',
    trackingNumber: '',
    createdAt: Date.now(),
  }
  state.trades.push(trade)
  app.status = 'SELECTED'
  applicationsOf(post.id).forEach((a) => { if (a.id !== appId) a.status = 'REJECTED' })
  post.status = 'MATCHED'
  addSys(trade.id, 'matched', { buyer: buyerId, agent: agentId })
  return trade
}

export function payTrade(tradeId) {
  setStatus(tradeById(tradeId), 'PAID', 'paid')
}

export function uploadReceipt(tradeId, image) {
  const t = tradeById(tradeId)
  t.receiptImage = image
  setStatus(t, 'PURCHASED', 'purchased')
}

export function shipTrade(tradeId, carrier, trackingNumber) {
  const t = tradeById(tradeId)
  t.carrier = carrier
  t.trackingNumber = trackingNumber
  setStatus(t, 'SHIPPED', 'shipped', { carrier, number: trackingNumber })
}

export function confirmReceive(tradeId) {
  const t = tradeById(tradeId)
  setStatus(t, 'DONE', 'done')
  postById(t.postId).status = 'DONE'
}

export function disputeTrade(tradeId, reason) {
  const t = tradeById(tradeId)
  state.reports.push({ id: uid('r'), tradeId, reporterId: me.value.id, reason, createdAt: Date.now() })
  setStatus(t, 'DISPUTE', 'dispute', { reason })
}

export function sendMessage(tradeId, text) {
  addMessage(tradeId, me.value.id, text)
}

export function addReview(tradeId, rating, comment) {
  const t = tradeById(tradeId)
  const targetId = t.buyerId === me.value.id ? t.agentId : t.buyerId
  state.reviews.push({
    id: uid('v'), tradeId, writerId: me.value.id, targetId, rating, comment, createdAt: Date.now(),
  })
}

export function myTrades(userId) {
  return state.trades
    .filter((t) => t.buyerId === userId || t.agentId === userId)
    .map((t) => {
      const msgs = state.messages.filter((m) => m.tradeId === t.id)
      const last = msgs[msgs.length - 1]
      return { trade: t, last, lastAt: last ? last.createdAt : t.createdAt }
    })
    .sort((a, b) => b.lastAt - a.lastAt)
}

// 동네 자랑 올리기. offer가 있으면 사다드려요 글도 같이 만든다
export function addPick(data, offer) {
  let offerPostId = null
  if (offer) {
    const post = createPost({
      type: 'OFFER', title: offer.title, category: offer.category, itemCountry: me.value.country, region: me.value.region,
      regionLimited: true, itemPrice: offer.itemPrice, shippingFee: offer.shippingFee, reward: offer.reward,
      description: data.desc, image: data.image,
    })
    offerPostId = post.id
  }
  const pick = { id: uid('k'), authorId: me.value.id, country: me.value.country, region: me.value.region, likes: 0, likedBy: [], offerPostId, createdAt: Date.now(), ...data }
  state.picks.push(pick)
  return pick
}

export function toggleLike(pickId) {
  const p = state.picks.find((x) => x.id === pickId)
  const i = p.likedBy.indexOf(me.value.id)
  if (i >= 0) { p.likedBy.splice(i, 1); p.likes-- } else { p.likedBy.push(me.value.id); p.likes++ }
}

// 알뜰 여행 플랜 올리기 (그 지역 사람만)
export function addPlan(data) {
  const plan = { id: uid('pl'), authorId: me.value.id, country: me.value.country, region: me.value.region, likes: 0, likedBy: [], createdAt: Date.now(), ...data }
  state.plans.push(plan)
  return plan
}

export function togglePlanLike(planId) {
  const p = state.plans.find((x) => x.id === planId)
  const i = p.likedBy.indexOf(me.value.id)
  if (i >= 0) { p.likedBy.splice(i, 1); p.likes-- } else { p.likedBy.push(me.value.id); p.likes++ }
}

// 사진을 작게 줄여서 저장 (localStorage 용량 절약)
export function resizeImage(file, max = 640) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = reject
    reader.onload = () => {
      const img = new Image()
      img.onerror = reject
      img.onload = () => {
        const scale = Math.min(1, max / Math.max(img.width, img.height))
        const canvas = document.createElement('canvas')
        canvas.width = Math.round(img.width * scale)
        canvas.height = Math.round(img.height * scale)
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height)
        resolve(canvas.toDataURL('image/jpeg', 0.72))
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  })
}
