<script setup>
import { computed, onMounted, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { state, me, userById, postById, toggleLike } from '../store.js'
import { areaByKey, PICK_KINDS } from '../data/places.js'
import { categoryOf } from '../data/constants.js'
import { t, tx, uname, regionName, countryName } from '../i18n.js'
import { illust } from '../illust.js'
import Flag from '../components/Flag.vue'
import Icon from '../components/Icon.vue'
import Avatar from '../components/Avatar.vue'
import GradeBadge from '../components/GradeBadge.vue'
import Postmark from '../components/Postmark.vue'
import PostCard from '../components/PostCard.vue'
import UserChip from '../components/UserChip.vue'
import PlanCard from '../components/PlanCard.vue'

const route = useRoute()
const router = useRouter()
const area = computed(() => areaByKey(route.params.area))
const inArea = (country, region) => country === area.value.country && area.value.prefs.includes(region)
const prefNames = computed(() => area.value.prefs.map(regionName).join(' · '))
const iLiveHere = computed(() => inArea(me.value.country, me.value.region))

// 동네 자랑: 좋아요 많은 순
const picks = computed(() =>
  state.picks.filter((k) => inArea(k.country, k.region)).sort((a, b) => b.likes - a.likes || b.createdAt - a.createdAt),
)
const offerOf = (k) => k.offerPostId && postById(k.offerPostId)

// 자랑 → 대리구매로: 사다드려요 글이 있으면 그 글로, 없으면 구해요 글쓰기를 미리 채워서
function ask(k) {
  const offer = offerOf(k)
  if (offer && offer.status === 'OPEN') return router.push('/posts/' + offer.id)
  router.push({
    path: '/posts/new',
    query: { type: 'REQUEST', country: k.country, region: k.region, cat: k.kind === 'food' ? '가공식품' : '굿즈', title: t('pick.requestTitle', { title: tx(k.title) }) },
  })
}

const posts = computed(() =>
  state.posts
    .filter((p) => inArea(p.itemCountry, p.region))
    .sort((a, b) => (a.status === 'OPEN' ? 0 : 1) - (b.status === 'OPEN' ? 0 : 1) || b.bumpedAt - a.bumpedAt),
)
const people = computed(() => state.users.filter((u) => inArea(u.country, u.region)))

// 알뜰 여행 플랜: 좋아요 많은 순
const plans = computed(() =>
  state.plans.filter((p) => inArea(p.country, p.region)).sort((a, b) => b.likes - a.likes || b.createdAt - a.createdAt),
)
const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
// 거래 완료 카드에서 오면 플랜으로 바로 이동
onMounted(() => { if (route.query.focus === 'plans') nextTick(() => scrollTo('plans')) })
</script>

<template>
  <div v-if="!area" class="empty">{{ t('notFound.post') }}</div>
  <template v-else>
    <button class="back" @click="router.back()"><Icon name="back" :size="16" />{{ t('back').replace('← ', '') }}</button>

    <!-- 엽서 모양 머리 -->
    <section class="postcard-head" :style="{ background: area.tint }">
      <Postmark class="postcard-head-mark" :size="70" :top="tx(area.name).split(' · ')[0]" :bottom="area.metro ? t('region.metro') : t('local')" middle="DOSI TOSHI" />
      <div class="postcard-head-text">
        <p class="muted small"><Flag :c="area.country" /> {{ countryName(area.country) }}</p>
        <h2>{{ tx(area.name) }}</h2>
        <span v-if="!area.metro" class="tag tag-local">{{ t('local') }}</span>
        <p class="postcard-intro">{{ area.intro ? tx(area.intro) : t('area.generic', { prefs: prefNames }) }}</p>
        <p class="area-prefs">{{ t('area.prefs') }} · {{ prefNames }}</p>
      </div>
      <img :src="illust(area.illust)" alt="" />
    </section>

    <!-- 우리 동네 자랑 -->
    <div class="section-head">
      <h3>{{ t('pick.title') }}</h3>
      <RouterLink v-if="iLiveHere" :to="{ path: '/picks/new', query: { area: area.key } }" class="more"><Icon name="plus" :size="15" />{{ t('pick.add') }}</RouterLink>
    </div>
    <p class="section-sub">{{ iLiveHere ? t('pick.sub') : t('pick.onlyLocal', { area: tx(area.name) }) }}</p>

    <div class="list">
      <article v-for="k in picks" :id="'pick-' + k.id" :key="k.id" class="pick">
        <div class="pick-top">
          <div class="pick-thumb">
            <img v-if="k.image" :src="k.image" alt="" class="thumb-photo" />
            <img v-else :src="illust(PICK_KINDS[k.kind])" alt="" />
          </div>
          <div class="pick-body">
            <div class="pick-tags">
              <span class="tag" :class="'tag-kind-' + k.kind">{{ t('pick.kind.' + k.kind) }}</span>
              <span class="muted small">{{ regionName(k.region) }}</span>
              <span v-if="offerOf(k)" class="tag tag-offer">{{ t('pick.linked') }}</span>
            </div>
            <b class="pick-title">{{ tx(k.title) }}</b>
            <p class="pick-desc">{{ tx(k.desc) }}</p>
          </div>
        </div>
        <div class="pick-foot">
          <RouterLink :to="'/users/' + k.authorId" class="pick-author">
            <Avatar :user="userById(k.authorId)" :size="26" />
            {{ uname(userById(k.authorId)) }} <GradeBadge :user="userById(k.authorId)" />
          </RouterLink>
          <button class="like" :class="{ on: k.likedBy.includes(me.id) }" @click="toggleLike(k.id)">♥ {{ k.likes }}</button>
        </div>
        <button v-if="k.kind !== 'spot' && k.authorId !== me.id" class="btn btn-block pick-cta" :class="{ 'btn-ghost': !offerOf(k) }" @click="ask(k)">
          {{ offerOf(k) ? t('pick.askOffer', { name: uname(userById(k.authorId)) }) : t('pick.askRequest') }}
        </button>
      </article>
      <div v-if="!picks.length" class="empty small">{{ t('pick.none') }}</div>
    </div>

    <!-- 알뜰 여행 플랜 -->
    <div id="plans" class="section-head">
      <h3>{{ t('plan.title') }}</h3>
      <RouterLink v-if="iLiveHere" :to="{ path: '/plans/new', query: { area: area.key } }" class="more"><Icon name="plus" :size="15" />{{ t('plan.add') }}</RouterLink>
    </div>
    <p class="section-sub">{{ t('plan.sub') }} · {{ t('plan.estimate') }}</p>
    <div class="list">
      <PlanCard v-for="p in plans" :key="p.id" :plan="p" @pick="(id) => scrollTo('pick-' + id)" />
      <div v-if="!plans.length" class="empty small">{{ t('plan.none') }}</div>
    </div>

    <!-- 이 권역 상품 -->
    <h3 class="section-title">{{ t('region.posts', { region: tx(area.name) }) }}</h3>
    <div class="list">
      <PostCard v-for="p in posts" :key="p.id" :post="p" />
      <div v-if="!posts.length" class="empty small">{{ t('empty.posts') }}</div>
    </div>

    <!-- 사는 이웃 -->
    <h3 class="section-title">{{ t('region.people', { region: tx(area.name) }) }}</h3>
    <div class="card people">
      <UserChip v-for="u in people" :key="u.id" :user="u" :size="40" />
      <p v-if="!people.length" class="muted small">{{ t('region.noPeople') }}</p>
    </div>
  </template>
</template>
