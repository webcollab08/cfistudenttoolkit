<script setup lang="ts">
import { computed } from 'vue'
import { isNote, withCopyNotes, type Fill } from '../../radio/fill'
import type { RadioLine } from '../../radio/types'
import RadioMarks from './RadioMarks.vue'

const props = defineProps<{ lines: RadioLine[]; fill: Fill }>()

const shown = computed(() =>
  withCopyNotes(props.lines).map(([speaker, text]) => ({
    kind: isNote(text) ? 'note' : speaker === 'You' ? 'pilot' : speaker === 'ATIS' ? 'atis' : 'atc',
    label: isNote(text) ? 'Note' : speaker === 'You' ? 'You say' : speaker === 'ATIS' ? 'ATIS' : 'ATC says',
    text: props.fill(isNote(text) ? text.slice(1, -1) : text),
  })),
)
</script>

<template>
  <div class="rc-lines">
    <p v-for="(line, i) in shown" :key="i" class="rc-line" :class="`is-${line.kind}`">
      <span class="rc-who">{{ line.label }}</span>
      <span class="rc-said"><RadioMarks :text="line.text" /></span>
    </p>
  </div>
</template>
