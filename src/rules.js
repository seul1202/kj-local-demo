// 등급 · 수수료 · 환율 규칙 (시연용 고정값)
import { COUNTRIES } from './data/constants.js'

export const JPY_TO_KRW = 9.2
export const BUYER_FEE_RATE = 0.05
export const NEWBIE_DAYS = 7
export const NEWBIE_LIMIT_KRW = 50000
const DAY = 24 * 60 * 60 * 1000

export const GRADES = {
  sprout: { key: 'sprout', fee: 0, rank: 3 },
  neighbor: { key: 'neighbor', fee: 0.05, rank: 1 },
  regular: { key: 'regular', fee: 0.03, rank: 3, minSent: 10, minRating: 4.5 },
  master: { key: 'master', fee: 0.01, rank: 4, minSent: 30, minRating: 4.7 },
}

export const currencyOf = (country) => COUNTRIES[country].currency

export function convert(amount, from, to) {
  if (from === to) return amount
  return from === 'JPY' ? Math.round(amount * JPY_TO_KRW) : Math.round(amount / JPY_TO_KRW)
}

export const toKRW = (amount, cur) => convert(amount, cur, 'KRW')

export function fmt(amount, cur) {
  const n = Math.round(amount || 0).toLocaleString('ko-KR')
  return cur === 'JPY' ? `¥${n}` : `₩${n}`
}

export function isNewbie(user, now = Date.now()) {
  return now - user.joinedAt < NEWBIE_DAYS * DAY
}

export function newbieDaysLeft(user, now = Date.now()) {
  return Math.max(0, Math.ceil((user.joinedAt + NEWBIE_DAYS * DAY - now) / DAY))
}

// 보낸 거래 수(대리구매로 완료한 건) + 받은 평점
export function userStats(state, userId) {
  const user = state.users.find((u) => u.id === userId)
  const liveSent = state.trades.filter((t) => t.agentId === userId && t.status === 'DONE').length
  const liveBought = state.trades.filter((t) => t.buyerId === userId && t.status === 'DONE').length
  const reviews = state.reviews.filter((r) => r.targetId === userId)
  const ratingCount = user.history.ratingCount + reviews.length
  const ratingSum = user.history.ratingSum + reviews.reduce((s, r) => s + r.rating, 0)
  return {
    sent: user.history.sent + liveSent,
    bought: user.history.bought + liveBought,
    ratingCount,
    rating: ratingCount ? ratingSum / ratingCount : null,
  }
}

export function gradeOf(state, user) {
  if (isNewbie(user)) return GRADES.sprout
  const { sent, rating } = userStats(state, user.id)
  if (sent >= GRADES.master.minSent && rating >= GRADES.master.minRating) return GRADES.master
  if (sent >= GRADES.regular.minSent && rating >= GRADES.regular.minRating) return GRADES.regular
  return GRADES.neighbor
}

// 다음 등급까지 남은 조건 (문구는 화면에서 만든다)
export function nextGradeInfo(state, user) {
  const g = gradeOf(state, user)
  const { sent, rating } = userStats(state, user.id)
  if (g.key === "sprout") return { kind: "sprout", target: GRADES.neighbor, days: newbieDaysLeft(user), progress: null }
  const target = g.key === "neighbor" ? GRADES.regular : g.key === "regular" ? GRADES.master : null
  if (!target) return { kind: "max", progress: 1 }
  const needSent = Math.max(0, target.minSent - sent)
  const needRating = (rating ?? 0) < target.minRating ? target.minRating : null
  return { kind: needSent || needRating ? "need" : "reached", target, needSent, needRating, progress: Math.min(1, sent / target.minSent) }
}

// 거래 금액 계산 (상품 나라 통화 기준)
export function calcAmounts({ itemPrice, shippingFee, reward, currency, agentFeeRate, buyerCurrency }) {
  const subtotal = itemPrice + shippingFee + reward
  const buyerFee = Math.round(subtotal * BUYER_FEE_RATE)
  const agentFee = Math.round(subtotal * agentFeeRate)
  const buyerTotal = subtotal + buyerFee
  return {
    subtotal,
    buyerFee,
    agentFee,
    buyerTotal,
    agentPayout: subtotal - agentFee,
    buyerTotalConverted: convert(buyerTotal, currency, buyerCurrency),
    platformRevenue: buyerFee + agentFee,
  }
}
