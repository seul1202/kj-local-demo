<script setup>
// 알뜰 여행 플랜 카드: 일정 · 예상 비용 합계 · 알뜰 팁 · 동네 자랑/대리구매 연결
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { state, me, userById, togglePlanLike } from '../store.js'
import { fmt, currencyOf, convert } from '../rules.js'
import { t, tx, uname } from '../i18n.js'
import Avatar from './Avatar.vue'
import GradeBadge from './GradeBadge.vue'

const props = defineProps({ plan: { type: Object, required: true } })
const emit = defineEmits(['pick'])
const router = useRouter()

const author = computed(() => userById(props.plan.authorId))
const cur = computed(() => currencyOf(props.plan.country))
const myCur = computed(() => currencyOf(me.value.country))
const total = computed(() => props.plan.items.reduce((s, i) => s + (Number(i.cost) || 0), 0))
const days = computed(() => [...new Set(props.plan.items.map((i) => i.day || 1))].sort())
const itemsOf = (d) => props.plan.items.filter((i) => (i.day || 1) === d)

// 만든 사람의 모집 중인 사다드려요 글 (같은 동네)
const offer = computed(() =>
  state.posts.find((p) => p.type === 'OFFER' && p.status === 'OPEN' && p.authorId === props.plan.authorId),
)
</script>

<template>
  <article class="plan">
    <div class="plan-head">
      <span class="tag tag-local">{{ t(plan.days === 2 ? 'plan.days2' : 'plan.days1') }}</span>
      <b class="plan-title">{{ tx(plan.title) }}</b>
      <div class="plan-total">
        <span>{{ t('plan.total') }}</span>
        <b>{{ fmt(total, cur) }}</b>
        <small v-if="cur !== myCur">≈ {{ fmt(convert(total, cur, myCur), myCur) }}</small>
      </div>
    </div>

    <div v-for="d in days" :key="d" class="plan-day">
      <div v-if="days.length > 1" class="plan-day-label">{{ t('plan.day', { n: d }) }}</div>
      <ol class="plan-items">
        <li v-for="(i, n) in itemsOf(d)" :key="n">
          <span class="plan-time">{{ i.time }}</span>
          <div class="plan-body">
            <b>{{ tx(i.place) }}</b>
            <button v-if="i.pickId" class="plan-pick" @click="emit('pick', i.pickId)">{{ t('plan.fromPick') }}</button>
            <p v-if="tx(i.note)">{{ tx(i.note) }}</p>
          </div>
          <span class="plan-cost" :class="{ free: !i.cost }">{{ i.cost ? fmt(i.cost, cur) : t('plan.free') }}</span>
        </li>
      </ol>
    </div>

    <div v-if="plan.tips && plan.tips.length" class="plan-tips">
      <b>{{ t('plan.tips') }}</b>
      <ul><li v-for="(tip, n) in plan.tips" :key="n">{{ tx(tip) }}</li></ul>
    </div>

    <div class="pick-foot">
      <RouterLink :to="'/users/' + plan.authorId" class="pick-author">
        <Avatar :user="author" :size="26" />
        {{ uname(author) }} <GradeBadge :user="author" />
      </RouterLink>
      <button class="like" :class="{ on: plan.likedBy.includes(me.id) }" @click="togglePlanLike(plan.id)">♥ {{ plan.likes }}</button>
    </div>
    <button v-if="offer && plan.authorId !== me.id" class="btn btn-ghost btn-block" @click="router.push('/posts/' + offer.id)">
      {{ t('plan.askOffer', { name: uname(author) }) }}
    </button>
  </article>
</template>
