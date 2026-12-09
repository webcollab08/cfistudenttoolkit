<script setup lang="ts">
import { ArrowRight, Mail, Plane, ShieldCheck } from '@lucide/vue'
import { computed, reactive, ref } from 'vue'
import { useRoute } from 'vue-router'
import SkyHero from '../components/SkyHero.vue'
import TurnstileWidget from '../components/TurnstileWidget.vue'
import { useBooking } from '../booking'
import { contactRoles, contactTopics, type ContactTopicId } from '../data/offers'
import { vReveal } from '../reveal'
import { turnstileSiteKey } from '../turnstile'

// Handled by netlify/functions/contact.mjs, which checks the Turnstile token with
// Cloudflare before passing the message on to Netlify Forms.
const CONTACT_ENDPOINT = '/api/contact'
const isDev = import.meta.env.DEV
const siteKey = turnstileSiteKey()
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type Status = 'idle' | 'sending' | 'sent' | 'error'

const route = useRoute()
const openBooking = useBooking()

const queryTopic = route.query.topic
const startingTopic: ContactTopicId =
  contactTopics.find((topic) => topic.id === queryTopic)?.id ?? 'general'

const form = reactive({
  name: '',
  email: '',
  role: '',
  topic: startingTopic,
  message: '',
  botField: '',
})
const touched = reactive({ name: false, email: false, message: false, check: false })
const status = ref<Status>('idle')
const errorMessage = ref('')

const turnstile = ref<InstanceType<typeof TurnstileWidget> | null>(null)
const token = ref('')
const checkFailed = ref(false)

const errors = computed(() => ({
  name: form.name.trim() ? '' : 'What should Aira call you?',
  email: !form.email.trim()
    ? 'Add your email so Aira can reply.'
    : EMAIL_PATTERN.test(form.email.trim())
      ? ''
      : 'That email looks a little off. Mind checking it?',
  message:
    form.message.trim().length >= 10 ? '' : 'Share a little more, even one sentence helps.',
  check: token.value ? '' : 'One last step: please complete the quick security check.',
}))
const hasErrors = computed(() => Object.values(errors.value).some(Boolean))
const firstName = computed(() => form.name.trim().split(/\s+/)[0] ?? '')

function onVerified(value: string) {
  token.value = value
  checkFailed.value = false
}

function onExpired() {
  token.value = ''
}

function onCheckFailed() {
  token.value = ''
  checkFailed.value = true
}

// Each token works once, so get a fresh one after every attempt.
function refreshCheck() {
  token.value = ''
  turnstile.value?.reset()
}

async function submit() {
  touched.name = touched.email = touched.message = touched.check = true
  if (!siteKey || hasErrors.value) return

  status.value = 'sending'
  errorMessage.value = ''

  // Netlify Functions don't run under the Vite dev server, so local runs stop here.
  if (isDev) {
    await new Promise((resolve) => setTimeout(resolve, 600))
    status.value = 'sent'
    return
  }

  try {
    const response = await fetch(CONTACT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: form.name.trim(),
        email: form.email.trim(),
        role: form.role,
        topic: contactTopics.find((topic) => topic.id === form.topic)?.label ?? form.topic,
        message: form.message.trim(),
        'bot-field': form.botField,
        token: token.value,
      }),
    })
    if (response.ok) {
      status.value = 'sent'
      return
    }
    errorMessage.value =
      response.status === 403
        ? "The security check didn't go through. Please try it once more."
        : "Hmm, that didn't go through. Please try again in a moment. Your message is still here."
    console.error(`Contact form failed with status ${response.status}.`)
  } catch (error) {
    console.error('Contact form could not be sent.', error)
    errorMessage.value =
      "Hmm, that didn't go through. Please check your connection and try again. Your message is still here."
  }
  status.value = 'error'
  refreshCheck()
}

function startOver() {
  form.message = ''
  touched.message = touched.check = false
  status.value = 'idle'
  token.value = ''
}
</script>

<template>
  <section class="view contact-view">
    <SkyHero size="compact">
      <template #eyebrow><Mail aria-hidden="true" /> Contact</template>
      <template #title>We'd love to <em>hear from you.</em></template>
      Questions about training, feedback on the toolkit or just want to say hi? Send a note and
      Aira will get back to you.
    </SkyHero>

    <div v-reveal class="contact-layout">
      <div class="contact-card">
        <Transition name="swap" mode="out-in">
          <div v-if="status === 'sent'" key="sent" class="support-message" role="status">
            <span class="message-mark" aria-hidden="true"><Plane /></span>
            <h2>Thanks{{ firstName ? `, ${firstName}` : '' }}! Your message is on its way.</h2>
            <p>Aira will reply to {{ form.email.trim() }} soon.</p>
            <p v-if="isDev" class="preview-note">
              Local preview: nothing was sent. On the live Netlify site this goes to the site's form
              inbox.
            </p>
            <button type="button" class="button button-outline" @click="startOver">
              Send another message
            </button>
          </div>

          <form v-else key="form" class="contact-form" novalidate @submit.prevent="submit">
            <p class="sr-only">
              <label>Leave this empty: <input v-model="form.botField" name="bot-field" /></label>
            </p>

            <div class="field-row">
              <label class="field">
                <span>Your name</span>
                <input
                  v-model="form.name"
                  type="text"
                  autocomplete="name"
                  placeholder="First and last name"
                  :aria-invalid="touched.name && !!errors.name"
                  aria-describedby="name-error"
                  @blur="touched.name = true"
                />
                <small v-if="touched.name && errors.name" id="name-error" class="field-error">
                  {{ errors.name }}
                </small>
              </label>
              <label class="field">
                <span>Email</span>
                <input
                  v-model="form.email"
                  type="email"
                  autocomplete="email"
                  placeholder="you@example.com"
                  :aria-invalid="touched.email && !!errors.email"
                  aria-describedby="email-error"
                  @blur="touched.email = true"
                />
                <small v-if="touched.email && errors.email" id="email-error" class="field-error">
                  {{ errors.email }}
                </small>
              </label>
            </div>

            <label class="field">
              <span>I am… <em>(optional)</em></span>
              <select v-model="form.role">
                <option value="">Choose one</option>
                <option v-for="role in contactRoles" :key="role" :value="role">{{ role }}</option>
              </select>
            </label>

            <fieldset class="field topic-field">
              <legend>What's this about?</legend>
              <div class="topic-grid">
                <label
                  v-for="topic in contactTopics"
                  :key="topic.id"
                  class="topic-chip"
                  :class="{ 'is-on': form.topic === topic.id }"
                >
                  <input v-model="form.topic" type="radio" name="topic" :value="topic.id" />
                  {{ topic.label }}
                </label>
              </div>
            </fieldset>

            <label class="field">
              <span>Your message</span>
              <textarea
                v-model="form.message"
                rows="5"
                placeholder="Ask anything. There are no silly questions here."
                :aria-invalid="touched.message && !!errors.message"
                aria-describedby="message-error"
                @blur="touched.message = true"
              ></textarea>
              <small v-if="touched.message && errors.message" id="message-error" class="field-error">
                {{ errors.message }}
              </small>
            </label>

            <div class="field turnstile-field">
              <span class="turnstile-label">
                <ShieldCheck aria-hidden="true" /> Quick security check
              </span>
              <TurnstileWidget
                v-if="siteKey"
                ref="turnstile"
                :site-key="siteKey"
                action="contact"
                @verified="onVerified"
                @expired="onExpired"
                @failed="onCheckFailed"
              />
              <p v-else class="form-alert" role="alert">
                The contact form isn't fully set up yet. Please try again soon.
              </p>
              <small v-if="checkFailed" class="field-error">
                The security check couldn't load. Please refresh the page and try again.
              </small>
              <small v-else-if="touched.check && errors.check" class="field-error">
                {{ errors.check }}
              </small>
            </div>

            <p v-if="status === 'error'" class="form-alert" role="alert">{{ errorMessage }}</p>

            <div class="booking-actions contact-actions">
              <button type="submit" class="button button-dark" :disabled="status === 'sending' || !siteKey">
                {{ status === 'sending' ? 'Sending…' : 'Send message' }} <ArrowRight aria-hidden="true" />
              </button>
            </div>
          </form>
        </Transition>
      </div>

      <aside class="contact-side">
        <div class="contact-side-card">
          <p class="eyebrow">PREFER TO TALK?</p>
          <h2>Book a free 30-minute intro chat.</h2>
          <p>A relaxed, online way to say hello and ask your questions live.</p>
          <button type="button" class="button button-outline" @click="openBooking('intro')">
            Pick a time <ArrowRight aria-hidden="true" />
          </button>
        </div>
        <div class="contact-side-card is-quiet">
          <p class="eyebrow">GOOD TO KNOW</p>
          <ul>
            <li>Your details are only used to reply to you.</li>
            <li>For urgent flight matters, contact your instructor or flight school directly.</li>
          </ul>
        </div>
      </aside>
    </div>
  </section>
</template>
