<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { loadTurnstile } from '../turnstile'

const props = defineProps<{ siteKey: string; action?: string }>()
const emit = defineEmits<{
  verified: [token: string]
  expired: []
  failed: []
}>()

const container = ref<HTMLDivElement | null>(null)
let widgetId: string | undefined

onMounted(async () => {
  try {
    const turnstile = await loadTurnstile()
    if (!container.value) return
    widgetId = turnstile.render(container.value, {
      sitekey: props.siteKey,
      action: props.action,
      theme: 'light',
      // The full widget needs at least 300px. On the smallest phones use the compact one.
      size: container.value.clientWidth < 300 ? 'compact' : 'flexible',
      callback: (token) => emit('verified', token),
      'expired-callback': () => emit('expired'),
      'timeout-callback': () => emit('expired'),
      'error-callback': (code) => {
        console.error('Cloudflare Turnstile reported an error.', code)
        emit('failed')
      },
    })
  } catch (error) {
    console.error(error)
    emit('failed')
  }
})

onBeforeUnmount(() => {
  if (widgetId && window.turnstile) window.turnstile.remove(widgetId)
})

// Tokens are single-use, so the form resets the widget after every send attempt.
function reset() {
  if (widgetId && window.turnstile) window.turnstile.reset(widgetId)
}

defineExpose({ reset })
</script>

<template>
  <div ref="container" class="turnstile"></div>
</template>
