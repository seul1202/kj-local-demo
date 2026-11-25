<script setup>
// 상품 썸네일 = 우표(톱니 테두리). 사진이 있으면 사진, 없으면 카테고리 3D 일러스트
import { computed } from 'vue'
import { categoryOf } from '../data/constants.js'
import { illust } from '../illust.js'
import { regionName, t } from '../i18n.js'
import Postmark from './Postmark.vue'

const props = defineProps({
  post: { type: Object, required: true },
  size: { type: Number, default: 88 },
  mark: { type: Boolean, default: true },
})
const cat = computed(() => categoryOf(props.post.category))
</script>

<template>
  <div class="stamp-wrap" :style="{ width: size + 'px', height: size * 1.12 + 'px' }">
    <div class="stamp">
      <div class="stamp-face" :style="{ background: cat.tint }">
        <img v-if="post.image" :src="post.image" alt="" class="thumb-photo" />
        <img v-else :src="illust(cat.illust)" alt="" :style="{ width: size * 0.58 + 'px', height: size * 0.58 + 'px' }" />
      </div>
    </div>
    <Postmark v-if="mark && post.regionLimited" class="stamp-mark" :size="size * 0.56"
      :top="regionName(post.region)" :bottom="t('limited')" />
  </div>
</template>
