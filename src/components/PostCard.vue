<script setup>
import { computed } from 'vue'
import { userById, applicationsOf } from '../store.js'
import { fmt, currencyOf } from '../rules.js'
import { t, tx, uname, regionName, timeAgo } from '../i18n.js'
import Flag from './Flag.vue'
import Thumb from './Thumb.vue'
import Icon from './Icon.vue'
import GradeBadge from './GradeBadge.vue'
import { isLocal } from '../data/places.js'

const props = defineProps({ post: { type: Object, required: true } })
const author = computed(() => userById(props.post.authorId))
const cur = computed(() => currencyOf(props.post.itemCountry))
const count = computed(() => applicationsOf(props.post.id).length)
</script>

<template>
  <RouterLink :to="'/posts/' + post.id" class="postcard" :class="{ dim: post.status !== 'OPEN' }">
    <Thumb :post="post" :size="84" />
    <div class="postcard-body">
      <div class="postcard-title">
        <span v-if="post.status !== 'OPEN'" class="tag" :class="'tag-' + post.status">{{ t('post.' + post.status) }}</span>
        {{ tx(post.title) }}
      </div>
      <div class="muted small">
        <Flag :c="post.itemCountry" /> {{ regionName(post.region) }}
        <span v-if="isLocal(post.itemCountry, post.region)" class="tag tag-local">{{ t('local') }}</span>
        · {{ timeAgo(post.bumpedAt) }}
      </div>
      <div class="postcard-price">
        <b>{{ fmt(post.itemPrice, cur) }}</b>
        <span class="reward">{{ t('card.reward', { x: fmt(post.reward, cur) }) }}</span>
      </div>
      <div class="postcard-foot muted small">
        <span>{{ uname(author) }} <GradeBadge :user="author" /></span>
        <span v-if="count"><Icon name="users" :size="14" />{{ t('card.applicants', { n: count }) }}</span>
      </div>
    </div>
  </RouterLink>
</template>
