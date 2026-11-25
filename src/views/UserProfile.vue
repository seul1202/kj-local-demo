<script setup>
import Icon from '../components/Icon.vue'
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { state, userById } from '../store.js'
import { userStats } from '../rules.js'
import { t, tx, uname, regionName, countryName, timeAgo } from '../i18n.js'
import Flag from '../components/Flag.vue'
import Avatar from '../components/Avatar.vue'
import GradeBadge from '../components/GradeBadge.vue'
import PostCard from '../components/PostCard.vue'

const route = useRoute()
const router = useRouter()
const user = computed(() => userById(route.params.id))
const s = computed(() => userStats(state, user.value.id))
const reviews = computed(() => state.reviews.filter((r) => r.targetId === user.value.id).sort((a, b) => b.createdAt - a.createdAt))
const posts = computed(() => state.posts.filter((p) => p.authorId === user.value.id && p.status === 'OPEN'))
</script>

<template>
  <div v-if="!user" class="empty">{{ t('notFound.user') }}</div>
  <template v-else>
    <button class="back" @click="router.back()"><Icon name="back" :size="16" />{{ t('back').replace('← ', '') }}</button>
    <div class="profile">
      <Avatar :user="user" :size="64" />
      <div>
        <h2>{{ uname(user) }} <GradeBadge :user="user" /></h2>
        <p class="muted small">
          <Flag :c="user.country" /> {{ countryName(user.country) }} {{ regionName(user.region) }}
          <span v-if="user.localVerified" class="tag tag-verified"><Icon name="check" :size="11" :stroke="3" />{{ t('verified') }}</span>
        </p>
        <p class="small">{{ tx(user.bio) }}</p>
        <p class="profile-stats">{{ t('stat.sent') }} <b>{{ s.sent }}</b> · {{ t('stat.bought') }} <b>{{ s.bought }}</b> · ★ <b>{{ s.rating ? s.rating.toFixed(1) : '-' }}</b> ({{ t('stat.reviews', { n: s.ratingCount }) }})</p>
      </div>
    </div>

    <h3 class="section-title">{{ t('user.reviews') }}</h3>
    <div v-if="!reviews.length" class="empty small">{{ t('user.noReviews') }}</div>
    <div v-for="r in reviews" :key="r.id" class="card review-item">
      <b>{{ uname(userById(r.writerId)) }}</b> <span class="stars-text">{{ '★'.repeat(r.rating) }}</span>
      <span class="muted small"> · {{ timeAgo(r.createdAt) }}</span>
      <p>{{ tx(r.comment) }}</p>
    </div>

    <h3 class="section-title">{{ t('user.openPosts') }}</h3>
    <div v-if="!posts.length" class="empty small">{{ t('user.noOpenPosts') }}</div>
    <div class="list"><PostCard v-for="p in posts" :key="p.id" :post="p" /></div>
  </template>
</template>
