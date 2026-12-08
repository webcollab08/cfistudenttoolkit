<script setup lang="ts">
import { Lightbulb, MessageCircleQuestion } from '@lucide/vue'
import type { Fill } from '../../radio/fill'
import type { RadioScript } from '../../radio/types'
import RadioLines from './RadioLines.vue'

defineProps<{ script: RadioScript; fill: Fill; open?: boolean }>()
</script>

<template>
  <details class="rc-script" :open="open">
    <summary>
      <span v-if="script.phase" class="rc-phase">{{ script.phase }}</span>
      <span class="rc-script-title">{{ script.title }}</span>
    </summary>
    <div class="rc-script-body">
      <RadioLines :lines="script.lines" :fill="fill" />
      <div v-if="script.why" class="rc-callout is-why">
        <MessageCircleQuestion aria-hidden="true" />
        <p><strong>Why it goes this way</strong>{{ fill(script.why) }}</p>
      </div>
      <div v-if="script.tip" class="rc-callout is-tip">
        <Lightbulb aria-hidden="true" />
        <p><strong>Tip</strong>{{ fill(script.tip) }}</p>
      </div>
    </div>
  </details>
</template>
