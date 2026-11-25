<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { state, me } from '../store.js'
import { MAPS, areaByKey } from '../data/places.js'
import { t, tx, countryName } from '../i18n.js'
import { illust } from '../illust.js'
import Flag from '../components/Flag.vue'

const router = useRouter()
// 기본은 상대 나라 지도 (사러 가는 쪽)
const country = ref(me.value.country === 'KR' ? 'JP' : 'KR')
const hover = ref(null)
const map = computed(() => MAPS[country.value])
const cols = computed(() => map.value.rows[0].length)
const rows = computed(() => map.value.rows.length)
const keyAt = (r, c) => {
  const ch = map.value.rows[r]?.[c]
  return ch && ch !== '.' ? map.value.keys[ch] : null
}

// 칸마다: 권역, 이웃 칸과 다른 쪽에만 선 · 둥근 모서리
const cells = computed(() => {
  const out = []
  for (let r = 0; r < rows.value; r++) {
    for (let c = 0; c < cols.value; c++) {
      const key = keyAt(r, c)
      if (!key) continue
      const diff = { t: keyAt(r - 1, c) !== key, b: keyAt(r + 1, c) !== key, l: keyAt(r, c - 1) !== key, rr: keyAt(r, c + 1) !== key }
      const R = '9px'
      out.push({
        id: `${r}-${c}`, key, area: areaByKey(key),
        style: {
          gridRow: r + 1, gridColumn: c + 1,
          borderTopWidth: diff.t ? '2px' : 0, borderBottomWidth: diff.b ? '2px' : 0,
          borderLeftWidth: diff.l ? '2px' : 0, borderRightWidth: diff.rr ? '2px' : 0,
          borderTopLeftRadius: diff.t && diff.l ? R : 0, borderTopRightRadius: diff.t && diff.rr ? R : 0,
          borderBottomLeftRadius: diff.b && diff.l ? R : 0, borderBottomRightRadius: diff.b && diff.rr ? R : 0,
        },
      })
    }
  }
  return out
})

const openCount = (a) => state.posts.filter((p) => p.status === 'OPEN' && p.itemCountry === a.country && a.prefs.includes(p.region)).length
const cellCount = (key) => map.value.rows.join('').split('').filter((ch) => map.value.keys[ch] === key).length
const labels = computed(() =>
  Object.entries(map.value.label).map(([key, [x, y]]) => {
    const a = areaByKey(key)
    return { key, a, count: openCount(a), big: cellCount(key) >= 4, left: ((x + 0.5) / cols.value) * 100 + '%', top: ((y + 0.5) / rows.value) * 100 + '%' }
  }),
)
const go = (key) => router.push('/r/' + key)
</script>

<template>
  <h2 class="page-title">{{ t('map.title') }}</h2>

  <div class="seg">
    <button v-for="c in ['JP', 'KR']" :key="c" :class="{ on: country === c }" @click="country = c">
      <Flag :c="c" :size="18" /> {{ countryName(c) }}
    </button>
  </div>
  <p class="muted small seg-hint">{{ t('map.sub') }}</p>

  <div class="cellmap" :style="{ '--cols': cols, '--rows': rows, maxWidth: cols * (country === 'JP' ? 40 : 54) + 'px' }">
    <button v-for="cell in cells" :key="cell.id" class="cell" :class="{ metro: cell.area.metro, hot: hover === cell.key }"
      :style="{ ...cell.style, background: cell.area.metro ? null : cell.area.tint }"
      :aria-label="tx(cell.area.name)"
      @mouseenter="hover = cell.key" @mouseleave="hover = null" @click="go(cell.key)"></button>
    <div v-for="l in labels" :key="l.key" class="map-label" :class="{ metro: l.a.metro, hot: hover === l.key }" :style="{ left: l.left, top: l.top }">
      <img v-if="l.big && !l.a.metro" :src="illust(l.a.illust)" alt="" />
      <b>{{ tx(l.a.name) }}</b>
      <i v-if="l.count" class="map-count">{{ l.count }}</i>
    </div>
  </div>

  <div class="map-legend">
    <span><i class="lg-local"></i>{{ t('local') }}</span>
    <span><i class="lg-metro"></i>{{ t('region.metro') }}</span>
    <span class="muted"><i class="map-count" style="position: static">3</i> {{ t('map.legendCount') }}</span>
  </div>
</template>
