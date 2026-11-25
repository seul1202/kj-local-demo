<script setup>
import { computed } from 'vue'
import { me, myTrades, postById, userById } from '../store.js'
import { t, tx, uname, messageText, timeAgo } from '../i18n.js'
import Avatar from '../components/Avatar.vue'

const items = computed(() =>
  myTrades(me.value.id).map((x) => ({
    ...x,
    post: postById(x.trade.postId),
    other: userById(x.trade.buyerId === me.value.id ? x.trade.agentId : x.trade.buyerId),
    role: t(x.trade.buyerId === me.value.id ? 'role.buyerShort' : 'role.agentShort'),
  })),
)
</script>

<template>
  <h2 class="page-title">{{ t('chats.title') }}</h2>
  <div v-if="!items.length" class="empty">
    {{ t('chats.empty') }}<br /><span class="small muted">{{ t('chats.emptyHint') }}</span>
  </div>
  <div class="list">
    <RouterLink v-for="x in items" :key="x.trade.id" :to="'/trades/' + x.trade.id" class="chatrow">
      <Avatar :user="x.other" :size="46" />
      <div class="chatrow-body">
        <div class="chatrow-top">
          <b>{{ uname(x.other) }}</b>
          <span class="tag" :class="'tag-t-' + x.trade.status">{{ t('trade.' + x.trade.status) }}</span>
          <span class="muted small right">{{ timeAgo(x.lastAt) }}</span>
        </div>
        <div class="small ellipsis">[{{ x.role }}] {{ tx(x.post.title) }}</div>
        <div class="muted small ellipsis">{{ messageText(x.last) }}</div>
      </div>
    </RouterLink>
  </div>
</template>
