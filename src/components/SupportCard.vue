<script setup lang="ts">
import { ArrowRight, Check, Plane, Sparkles } from '@lucide/vue'
import { computed, nextTick, ref } from 'vue'
import { SUPPORT_MAX, SUPPORT_MIN, supportAmounts } from '../data/offers'

type Stage = 'choosing' | 'thanks' | 'later'
type Frequency = 'once' | 'monthly'

const stage = ref<Stage>('choosing')
const frequency = ref<Frequency>('once')
const selected = ref<number | 'custom'>(10)
// v-model on a number input can hand back a number or a string.
const customText = ref<string | number>('')
const customInput = ref<HTMLInputElement | null>(null)

const amount = computed(() =>
  selected.value === 'custom' ? Math.round(Number(customText.value) * 100) / 100 : selected.value,
)
// An empty custom field becomes 0, which falls below the minimum.
const isValid = computed(
  () =>
    Number.isFinite(amount.value) && amount.value >= SUPPORT_MIN && amount.value <= SUPPORT_MAX,
)
const showCustomHint = computed(
  () => selected.value === 'custom' && String(customText.value).trim() !== '' && !isValid.value,
)
const note = computed(() =>
  selected.value === 'custom'
    ? 'Any amount helps, truly.'
    : (supportAmounts.find((option) => option.value === selected.value)?.note ?? ''),
)
const amountLabel = computed(() =>
  Number.isInteger(amount.value) ? `$${amount.value}` : `$${amount.value.toFixed(2)}`,
)
const sendLabel = computed(() =>
  isValid.value
    ? `Send ${amountLabel.value}${frequency.value === 'monthly' ? ' a month' : ''}`
    : 'Choose an amount',
)

async function chooseCustom() {
  selected.value = 'custom'
  await nextTick()
  customInput.value?.focus()
}

function send() {
  if (!isValid.value) return
  stage.value = 'thanks'
}

function startOver() {
  stage.value = 'choosing'
}
</script>

<template>
  <section id="support" class="support-card" aria-labelledby="support-title">
    <div class="support-intro">
      <p class="eyebrow"><span class="eyebrow-line"></span> TOTALLY OPTIONAL</p>
      <h2 id="support-title">Fuel the next <em>flight.</em></h2>
      <p>
        Everything in this toolkit stays free. If it has helped you feel a little more ready, a small
        tip helps build more lessons for the next student pilot. No pressure, ever.
      </p>
      <ul class="support-promises">
        <li><Check aria-hidden="true" /> Free tools stay free</li>
        <li><Check aria-hidden="true" /> No account needed</li>
      </ul>
    </div>

    <Transition name="swap" mode="out-in">
      <div v-if="stage === 'choosing'" key="choosing" class="support-form">
        <div class="frequency-toggle" role="group" aria-label="How often">
          <button
            type="button"
            :class="{ 'is-on': frequency === 'once' }"
            :aria-pressed="frequency === 'once'"
            @click="frequency = 'once'"
          >
            One time
          </button>
          <button
            type="button"
            :class="{ 'is-on': frequency === 'monthly' }"
            :aria-pressed="frequency === 'monthly'"
            @click="frequency = 'monthly'"
          >
            Monthly
          </button>
        </div>

        <div class="amount-grid" role="group" aria-label="Choose an amount">
          <button
            v-for="option in supportAmounts"
            :key="option.value"
            type="button"
            class="amount-chip"
            :class="{ 'is-on': selected === option.value }"
            :aria-pressed="selected === option.value"
            @click="selected = option.value"
          >
            ${{ option.value }}
          </button>
          <button
            type="button"
            class="amount-chip"
            :class="{ 'is-on': selected === 'custom' }"
            :aria-pressed="selected === 'custom'"
            @click="chooseCustom"
          >
            Other
          </button>
        </div>

        <label v-if="selected === 'custom'" class="custom-amount">
          <span>$</span>
          <input
            ref="customInput"
            v-model="customText"
            type="number"
            inputmode="decimal"
            :min="SUPPORT_MIN"
            :max="SUPPORT_MAX"
            step="1"
            placeholder="Your amount"
            aria-label="Custom amount in dollars"
            :aria-invalid="showCustomHint"
            @keydown.enter="send"
          />
        </label>
        <p v-if="showCustomHint" class="support-hint" role="status">
          Any amount from ${{ SUPPORT_MIN }} to ${{ SUPPORT_MAX }} works.
        </p>
        <p v-else class="support-note" aria-live="polite">{{ note }}</p>

        <div class="support-actions">
          <button type="button" class="button button-dark" :disabled="!isValid" @click="send">
            {{ sendLabel }} <ArrowRight aria-hidden="true" />
          </button>
          <button type="button" class="button button-quiet" @click="stage = 'later'">
            Maybe later
          </button>
        </div>
      </div>

      <div v-else-if="stage === 'thanks'" key="thanks" class="support-message" role="status">
        <span class="message-mark" aria-hidden="true"><Sparkles /></span>
        <h3>Thank you, that genuinely helps.</h3>
        <p>
          Your {{ amountLabel }}{{ frequency === 'monthly' ? ' a month' : '' }} goes straight into
          new lessons and practice tools.
        </p>
        <p class="preview-note">
          Preview only: no payment was taken. The live version would open a secure Stripe checkout
          here.
        </p>
        <button type="button" class="button button-outline" @click="startOver">Back</button>
      </div>

      <div v-else key="later" class="support-message" role="status">
        <span class="message-mark" aria-hidden="true"><Plane /></span>
        <h3>No worries at all.</h3>
        <p>Using the tools and getting ready for your next lesson is the best thanks. Happy studying!</p>
        <button type="button" class="button button-quiet" @click="startOver">
          Changed your mind? Show the options again
        </button>
      </div>
    </Transition>
  </section>
</template>
