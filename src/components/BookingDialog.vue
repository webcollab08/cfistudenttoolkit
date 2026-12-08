<script setup lang="ts">
import { ArrowRight, ArrowLeft, Check, Plus, X, Plane } from '@lucide/vue'
import { computed, ref } from 'vue'
import { focusTopics, sessionOptions, type SessionId } from '../data/offers'

type Step = 1 | 2 | 3 | 'done'

const dialog = ref<HTMLDialogElement | null>(null)
const step = ref<Step>(1)
const topics = ref<string[]>([])
const session = ref<SessionId>('intro')
const firstName = ref('')
const message = ref('')

const chosenSession = computed(
  () => sessionOptions.find((option) => option.id === session.value) ?? sessionOptions[0],
)
const topicSummary = computed(() => {
  const labels = focusTopics
    .filter((topic) => topics.value.includes(topic.id))
    .map((topic) => topic.label.toLowerCase())
  if (!labels.length) return 'whatever you need'
  return new Intl.ListFormat('en', { type: 'conjunction' }).format(labels)
})
const greeting = computed(() => (firstName.value.trim() ? `, ${firstName.value.trim()}` : ''))

function open(startWith: SessionId = 'intro', topicIds: string[] = []) {
  step.value = 1
  topics.value = [...topicIds]
  session.value = startWith
  firstName.value = ''
  message.value = ''
  dialog.value?.showModal()
}

function close() {
  dialog.value?.close()
}

function toggleTopic(id: string) {
  topics.value = topics.value.includes(id)
    ? topics.value.filter((item) => item !== id)
    : [...topics.value, id]
}

function closeOnBackdrop(event: MouseEvent) {
  if (event.target === dialog.value) close()
}

defineExpose({ open })
</script>

<template>
  <dialog
    ref="dialog"
    class="booking-dialog"
    aria-labelledby="booking-title"
    @click="closeOnBackdrop"
  >
    <div class="booking-panel">
      <div class="booking-top">
        <p class="eyebrow">
          <span class="eyebrow-line"></span>
          {{ step === 'done' ? 'ALMOST THERE' : `STEP ${step} OF 3` }}
        </p>
        <button type="button" class="booking-close" aria-label="Close" @click="close"><X aria-hidden="true" /></button>
      </div>

      <div v-if="step !== 'done'" class="booking-steps" aria-hidden="true">
        <span v-for="n in 3" :key="n" :class="{ 'is-on': n <= step }"></span>
      </div>

      <Transition name="swap" mode="out-in">
        <form v-if="step === 1" key="1" class="booking-body" @submit.prevent="step = 2">
          <h2 id="booking-title">What would you like a hand with?</h2>
          <p class="booking-lead">
            Pick as many as you like, or none at all. There are no wrong answers here.
          </p>
          <div class="topic-grid">
            <button
              v-for="topic in focusTopics"
              :key="topic.id"
              type="button"
              class="topic-chip"
              :class="{ 'is-on': topics.includes(topic.id) }"
              :aria-pressed="topics.includes(topic.id)"
              @click="toggleTopic(topic.id)"
            >
              <Check v-if="topics.includes(topic.id)" aria-hidden="true" /><Plus v-else aria-hidden="true" />
              {{ topic.label }}
            </button>
          </div>
          <div class="booking-actions">
            <button type="button" class="button button-quiet" @click="close">Not right now</button>
            <button type="submit" class="button button-dark">
              {{ topics.length ? 'Next' : "Skip, I'll explain later" }} <ArrowRight aria-hidden="true" />
            </button>
          </div>
        </form>

        <form v-else-if="step === 2" key="2" class="booking-body" @submit.prevent="step = 3">
          <h2 id="booking-title">Which kind of session feels right?</h2>
          <p class="booking-lead">
            New here? The free intro chat is a relaxed way to say hello first.
          </p>
          <div class="session-list" role="radiogroup" aria-label="Session type">
            <label
              v-for="option in sessionOptions"
              :key="option.id"
              class="session-option"
              :class="{ 'is-on': session === option.id }"
            >
              <input v-model="session" type="radio" name="session" :value="option.id" />
              <span class="session-copy">
                <span class="session-title">
                  {{ option.title }}
                  <small v-if="option.badge">{{ option.badge }}</small>
                </span>
                <span class="session-blurb">{{ option.blurb }}</span>
              </span>
              <span class="session-meta">
                <strong>{{ option.price }}</strong>
                <span>{{ option.length }}</span>
              </span>
            </label>
          </div>
          <div class="booking-actions">
            <button type="button" class="button button-quiet" @click="step = 1"><ArrowLeft aria-hidden="true" /> Back</button>
            <button type="submit" class="button button-dark">Next <ArrowRight aria-hidden="true" /></button>
          </div>
        </form>

        <form v-else-if="step === 3" key="3" class="booking-body" @submit.prevent="step = 'done'">
          <h2 id="booking-title">Anything you'd like to share?</h2>
          <p class="booking-lead">Both are optional. A sentence or two helps plan your time well.</p>
          <label class="field">
            <span>What should we call you?</span>
            <input v-model="firstName" type="text" autocomplete="given-name" placeholder="First name" />
          </label>
          <label class="field">
            <span>Where are you in your training?</span>
            <textarea
              v-model="message"
              rows="3"
              placeholder="e.g. About 10 hours in, and radio calls make me nervous."
            ></textarea>
          </label>
          <div class="booking-summary">
            {{ chosenSession.title }} · {{ chosenSession.length }} · {{ chosenSession.price }}
          </div>
          <div class="booking-actions">
            <button type="button" class="button button-quiet" @click="step = 2"><ArrowLeft aria-hidden="true" /> Back</button>
            <button type="submit" class="button button-dark">Choose a time <ArrowRight aria-hidden="true" /></button>
          </div>
        </form>

        <div v-else key="done" class="booking-body booking-done" role="status">
          <span class="message-mark" aria-hidden="true"><Plane /></span>
          <h2 id="booking-title">Looking forward to it{{ greeting }}!</h2>
          <p class="booking-lead">
            A {{ chosenSession.length }} {{ chosenSession.title.toLowerCase() }} focused on
            {{ topicSummary }}. Bring your questions, big or small.
          </p>
          <p class="preview-note">
            Preview only: nothing was booked. The live version would open the instructor's Calendly
            here to pick a time{{ session === 'coaching' ? ' and pay securely' : '' }}.
          </p>
          <div class="booking-actions">
            <button type="button" class="button button-dark" @click="close">Done</button>
          </div>
        </div>
      </Transition>
    </div>
  </dialog>
</template>
