// 브라우저 confirm/prompt/alert 대신 쓰는 페이지 안 대화상자 (임베드된 화면에서는 브라우저 창이 막힐 수 있음)
import { reactive } from 'vue'

export const dialog = reactive({ open: false, kind: 'confirm', message: '', value: '', resolve: null })

function show(kind, message) {
  return new Promise((resolve) => Object.assign(dialog, { open: true, kind, message, value: '', resolve }))
}

export const askConfirm = (message) => show('confirm', message)
export const askText = (message) => show('prompt', message)
export const notify = (message) => show('alert', message)

export function closeDialog(ok) {
  const { kind, value, resolve } = dialog
  dialog.open = false
  if (!resolve) return
  if (kind === 'prompt') resolve(ok ? value : null)
  else resolve(ok)
}
