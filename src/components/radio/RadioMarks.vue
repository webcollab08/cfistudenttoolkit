<script setup lang="ts">
import { Check, CircleCheck } from '@lucide/vue'
import { computed } from 'vue'

// Shows text where [chk] is a check mark (cleared to land) and [opt] is a
// check mark inside a circle (cleared for the option).
const props = defineProps<{ text: string }>()

const parts = computed(() =>
  props.text.split(/(\[chk\]|\[opt\])/).filter(Boolean).map((part) => ({
    mark: part === '[chk]' ? 'chk' : part === '[opt]' ? 'opt' : null,
    text: part,
  })),
)
</script>

<template>
  <template v-for="(part, i) in parts" :key="i">
    <Check v-if="part.mark === 'chk'" class="rc-mark" role="img" aria-label="check mark" />
    <CircleCheck
      v-else-if="part.mark === 'opt'"
      class="rc-mark"
      role="img"
      aria-label="check mark inside a circle"
    />
    <template v-else>{{ part.text }}</template>
  </template>
</template>
