<script setup>
import { computed } from 'vue'
import { state, me, myTrades, postById, resetDemo } from '../store.js'
import { gradeOf, userStats, nextGradeInfo, isNewbie, newbieDaysLeft, NEWBIE_DAYS } from '../rules.js'
import { t, tx, uname, regionName, countryName, gradeName } from '../i18n.js'
import { illust } from '../illust.js'
import Flag from '../components/Flag.vue'
import Avatar from '../components/Avatar.vue'
import Icon from '../components/Icon.vue'
import Postmark from '../components/Postmark.vue'
import PostCard from '../components/PostCard.vue'
import GuideSection from '../components/GuideSection.vue'
import { askConfirm } from '../dialog.js'

const g = computed(() => gradeOf(state, me.value))
const s = computed(() => userStats(state, me.value.id))
const next = computed(() => nextGradeInfo(state, me.value))
const nextText = computed(() => {
  const n = next.value
  if (n.kind === 'sprout') return t('next.sprout', { d: n.days, grade: gradeName(n.target) })
  if (n.kind === 'max') return t('next.max')
  if (n.kind === 'reached') return t('next.reached', { grade: gradeName(n.target) })
  const parts = []
  if (n.needSent) parts.push(t('part.sent', { n: n.needSent }))
  if (n.needRating) parts.push(t('part.rating', { r: n.needRating }))
  return t('next.need', { grade: gradeName(n.target), parts: parts.join(', ') })
})
// 스탬프 칸: 새싹은 7일, 이웃은 단골까지 10건. 칸이 너무 많아지면(마스터 30건) 막대로 보여준다.
const slots = computed(() => {
  const n = next.value
  if (n.kind === 'sprout') return { total: NEWBIE_DAYS, filled: NEWBIE_DAYS - n.days }
  if (n.target && n.target.minSent <= 10) return { total: n.target.minSent, filled: Math.min(s.value.sent, n.target.minSent) }
  return null
})
const newbie = computed(() => isNewbie(me.value))
const myPosts = computed(() => state.posts.filter((p) => p.authorId === me.value.id).sort((a, b) => b.createdAt - a.createdAt))
const trades = computed(() => myTrades(me.value.id))
// 끝났는데 내가 아직 후기를 안 쓴 거래
const reviewTodo = computed(() =>
  trades.value.find(({ trade }) => trade.status === 'DONE' && !state.reviews.some((r) => r.tradeId === trade.id && r.writerId === me.value.id)),
)

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

async function reset() {
  if (await askConfirm(t('confirm.reset'))) resetDemo()
}
</script>

<template>
  <h2 class="me-hello">{{ t('me.hello', { name: uname(me) }) }} <em>{{ t('me.welcome') }}</em></h2>

  <div class="profile">
    <Avatar :user="me" :size="60" />
    <div>
      <h2>{{ uname(me) }} <span v-if="me.localVerified" class="tag tag-verified"><Icon name="check" :size="11" :stroke="3" />{{ t('verified') }}</span></h2>
      <p class="muted small"><Flag :c="me.country" /> {{ countryName(me.country) }} {{ regionName(me.region) }}</p>
      <p class="profile-stats">{{ t('stat.sent') }} <b>{{ s.sent }}</b> · {{ t('stat.bought') }} <b>{{ s.bought }}</b> · ★ <b>{{ s.rating ? s.rating.toFixed(1) : '-' }}</b></p>
    </div>
  </div>

  <div class="stampcard">
    <div class="stampcard-top">
      <div>
        <div class="stampcard-label">{{ t('me.grade') }}</div>
        <div class="stampcard-grade">{{ gradeName(g) }}</div>
      </div>
      <div class="fee">
        <div class="stampcard-label">{{ t('me.fee') }}</div>
        <b>{{ Math.round(g.fee * 100) }}%</b>
      </div>
    </div>

    <div v-if="newbie" class="newbie">
      <img :src="illust('seedling')" alt="" />
      <div>
        <b>{{ t('newbie.benefit', { d: newbieDaysLeft(me) }) }}</b> · {{ t('newbie.items') }}
        <div class="muted small">{{ t('newbie.limit') }}</div>
      </div>
    </div>

    <div v-if="slots" class="slots">
      <div v-for="i in slots.total" :key="i" class="slot" :class="{ on: i <= slots.filled }">
        <Postmark v-if="i <= slots.filled" :size="58" top="DOSI TOSHI" bottom="OK" :middle="String(i)" />
        <template v-else>{{ i }}</template>
      </div>
    </div>
    <div v-else class="progress"><i :style="{ width: (next.progress ?? 1) * 100 + '%' }"></i></div>
    <p class="small">{{ nextText }}</p>
  </div>

  <div class="shortcuts">
    <a href="" @click.prevent="scrollTo('my-posts')"><img :src="illust('memo')" alt="" />{{ t('me.short.posts') }}</a>
    <RouterLink to="/chats"><img :src="illust('package')" alt="" />{{ t('me.short.trades') }}</RouterLink>
    <RouterLink :to="'/users/' + me.id"><img :src="illust('star')" alt="" />{{ t('me.short.reviews') }}</RouterLink>
    <a href="" @click.prevent="scrollTo('guide')"><img :src="illust('ticket')" alt="" />{{ t('me.short.guide') }}</a>
  </div>

  <h3 class="section-title">{{ t('me.trades') }}</h3>
  <RouterLink v-if="reviewTodo" :to="'/trades/' + reviewTodo.trade.id" class="nudge">{{ t('me.nudge') }}</RouterLink>
  <div v-if="!trades.length" class="empty small">{{ t('chats.empty') }}</div>
  <div class="list">
    <RouterLink v-for="x in trades" :key="x.trade.id" :to="'/trades/' + x.trade.id" class="row-link">
      <span class="tag" :class="'tag-t-' + x.trade.status">{{ t('trade.' + x.trade.status) }}</span>
      <span class="ellipsis">{{ tx(postById(x.trade.postId).title) }}</span>
      <span class="muted small">{{ t(x.trade.buyerId === me.id ? 'role.buyerShort' : 'role.agentShort') }}</span>
    </RouterLink>
  </div>

  <h3 id="my-posts" class="section-title">{{ t('me.posts', { n: myPosts.length }) }}</h3>
  <div v-if="!myPosts.length" class="empty small">{{ t('me.noPosts') }}</div>
  <div class="list">
    <PostCard v-for="p in myPosts" :key="p.id" :post="p" />
  </div>

  <GuideSection />

  <button class="btn btn-ghost btn-block reset" @click="reset"><Icon name="refresh" :size="16" />{{ t('btn.reset') }}</button>
</template>
