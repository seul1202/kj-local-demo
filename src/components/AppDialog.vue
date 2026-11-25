<script setup>
import { nextTick, ref, watch } from 'vue'
import { dialog, closeDialog } from '../dialog.js'
import { lang } from '../i18n.js'

const input = ref(null)
const ok = () => closeDialog(true)
watch(() => dialog.open, (open) => { if (open && dialog.kind === 'prompt') nextTick(() => input.value?.focus()) })
</script>

<template>
  <div v-if="dialog.open" class="dlg-back" @click.self="closeDialog(false)">
    <div class="dlg" role="dialog" aria-modal="true">
      <p class="dlg-msg">{{ dialog.message }}</p>
      <input v-if="dialog.kind === 'prompt'" ref="input" v-model="dialog.value" class="input" @keydown.enter="ok" />
      <div class="dlg-btns">
        <button v-if="dialog.kind !== 'alert'" class="btn btn-ghost" @click="closeDialog(false)">{{ lang === 'ja' ? 'キャンセル' : '취소' }}</button>
        <button class="btn" @click="ok">{{ lang === 'ja' ? 'OK' : '확인' }}</button>
      </div>
    </div>
  </div>
</template>
