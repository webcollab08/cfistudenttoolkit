<script setup lang="ts">
import { ArrowRight, Check, Mic, Play, Shuffle, Square, X } from '@lucide/vue'
import { computed, nextTick, onBeforeUnmount, reactive, ref, watch } from 'vue'
import type { TailInfo } from '../../radio/fill'
import {
  cardFills,
  cardRx,
  dealCard,
  fastOf,
  FAST_KEYS,
  MISSING_REASON,
  normAns,
  pickAp,
  type DealMemory,
  type DealtCard,
  type PracticeAtis,
} from '../../radio/practice'
import { canSpeak, speak, speakingKey, speechNotice, stopSpeaking } from '../../radio/speech'
import type { Airport, RadioCheckContent, Runway } from '../../radio/types'
import RadioScratchpad from './RadioScratchpad.vue'

const props = defineProps<{
  content: RadioCheckContent
  airport: Airport
  runway: Runway
  tail: TailInfo
  atis: PracticeAtis
}>()
const emit = defineEmits<{ phrase: [term: string] }>()

// Speech recognition is not in TypeScript's DOM types yet, so describe the parts we use.
interface Recognizer {
  lang: string
  interimResults: boolean
  continuous: boolean
  maxAlternatives: number
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null
  onerror: ((e: { error?: string }) => void) | null
  onend: (() => void) | null
  start(): void
  stop(): void
}
type RecognizerClass = new () => Recognizer
const RecognizerImpl: RecognizerClass | undefined =
  typeof window === 'undefined'
    ? undefined
    : ((window as unknown as { SpeechRecognition?: RecognizerClass }).SpeechRecognition ??
      (window as unknown as { webkitSpeechRecognition?: RecognizerClass }).webkitSpeechRecognition)
const canListen = !!RecognizerImpl
const canHear = canSpeak()

const set = props.content.cards
const deck = ref(set.decks[0]!.id)
const memory = reactive<DealMemory>({ seen: {}, lastNtAirport: '' })
const dealt = ref<DealtCard | null>(null)
const finished = ref(0)
const ntOpen = ref(true)

const step = ref(0)
const results = ref<[string, boolean][] | null>(null)
const shown = ref(false)
const more = ref(false)
const draft = ref('')
const transcript = ref(false)
const typingChosen = ref(false)
const recording = ref(false)
const heardLive = ref('')
const notice = ref('')
let recognizer: Recognizer | null = null

const cardEl = ref<HTMLElement | null>(null)
const answerBox = ref<HTMLTextAreaElement | null>(null)

const deckInfo = computed(() => set.decks.find((d) => d.id === deck.value) ?? set.decks[0]!)
const card = computed(() => dealt.value?.card ?? null)
const current = computed(() => card.value?.steps[step.value] ?? null)
const isLast = computed(() => !!card.value && step.value === card.value.steps.length - 1)
const id = computed(() => props.airport.id)

const fills = computed(() =>
  cardFills(props.airport, props.runway, props.tail, props.atis, dealt.value?.vals ?? {}),
)
const say = computed(() => pickAp(current.value?.say, id.value) ?? '')
const prompt = computed(() => pickAp(current.value?.prompt, id.value) ?? '')
const must = computed(() => pickAp(current.value?.must, id.value) ?? [])
const example = computed(() => pickAp(current.value?.ex, id.value) ?? '')
const why = computed(() => pickAp(current.value?.why, id.value) ?? '')
const isReadback = computed(() => current.value?.kind === 'readback')
const fast = computed(() => (isReadback.value ? fastOf(fills.value.text(say.value)) : null))
const allRight = computed(() => !!results.value && results.value.every(([, ok]) => ok))
const hidden = computed(() => canHear && !transcript.value && !results.value && !shown.value)
const typing = computed(() => !canListen || typingChosen.value || !!draft.value || !!results.value)

function resetStep() {
  shown.value = false
  more.value = false
  results.value = null
  draft.value = ''
  transcript.value = false
  typingChosen.value = false
  heardLive.value = ''
  notice.value = ''
}

function deal() {
  stopSpeaking()
  stopListening()
  dealt.value = dealCard(set, id.value, deck.value, memory, dealt.value?.index ?? -1)
  step.value = 0
  resetStep()
}

function scrollToCard() {
  nextTick(() => cardEl.value?.scrollIntoView({ block: 'start', behavior: 'smooth' }))
}

function newCard() {
  deal()
  scrollToCard()
}

function nextCard() {
  finished.value++
  deal()
  scrollToCard()
}

function nextStep() {
  step.value++
  resetStep()
}

function tryAgain() {
  step.value = 0
  resetStep()
}

function chooseDeck(next: string) {
  deck.value = next
  deal()
}

function listen() {
  if (speakingKey.value === 'card') stopSpeaking()
  else speak(fills.value.voice(say.value), 'card', props.tail)
}

function showAnswer() {
  stopSpeaking()
  shown.value = true
}

function check() {
  const text = normAns(draft.value)
  const ctx = { tail: props.tail, runway: props.runway, fillRw: fills.value.fillRw }
  const vals = dealt.value?.vals ?? {}
  results.value = must.value.map(([label, pattern]) => {
    try {
      return [label ?? '', new RegExp(cardRx(pattern ?? '', vals, ctx), 'i').test(text)]
    } catch (error) {
      console.error('Could not check this part of the answer.', label, error)
      return [label ?? '', false]
    }
  })
  nextTick(() => cardEl.value?.scrollIntoView({ block: 'start', behavior: 'smooth' }))
}

async function typeInstead() {
  typingChosen.value = true
  await nextTick()
  answerBox.value?.focus()
}

function stopListening() {
  if (recognizer) {
    try {
      recognizer.stop()
    } catch {
      // Already stopped.
    }
  }
}

function toggleMic() {
  if (recording.value) {
    stopListening()
    return
  }
  if (!RecognizerImpl) return
  stopSpeaking()
  notice.value = ''
  let heard = ''
  let error = ''
  const rec = new RecognizerImpl()
  recognizer = rec
  rec.lang = 'en-US'
  rec.interimResults = true
  rec.continuous = false
  rec.maxAlternatives = 1
  rec.onresult = (e) => {
    let text = ''
    for (let i = 0; i < e.results.length; i++) text += (e.results[i]?.[0]?.transcript ?? '') + ' '
    heard = text.trim()
    if (heard) heardLive.value = `“${heard}”`
  }
  rec.onerror = (e) => {
    error = e.error ?? 'error'
  }
  rec.onend = () => {
    recognizer = null
    recording.value = false
    heardLive.value = ''
    if (heard) {
      draft.value = heard
      typingChosen.value = true
    } else {
      notice.value =
        error === 'not-allowed' || error === 'service-not-allowed'
          ? 'The microphone is blocked. Allow it in your browser settings, or type your response.'
          : error === 'no-speech' || !error
            ? 'We did not hear anything. Try again, or type your response.'
            : 'Voice did not work here. Type your response instead.'
    }
  }
  try {
    rec.start()
    recording.value = true
  } catch (err) {
    console.error('Could not start the microphone.', err)
    recording.value = false
    notice.value = 'Voice did not work here. Type your response instead.'
  }
}

// A new airport or runway means new cards.
watch(
  () => [props.airport.id, props.runway.id],
  () => deal(),
  { immediate: true },
)

onBeforeUnmount(() => {
  stopSpeaking()
  stopListening()
})
</script>

<template>
  <div class="rc-cards">
    <p class="rc-setting-label">Choose a deck</p>
    <div class="rc-chips" role="group" aria-label="Flashcard deck">
      <button
        v-for="d in set.decks"
        :key="d.id"
        type="button"
        class="rc-chip"
        :aria-pressed="d.id === deck"
        @click="chooseDeck(d.id)"
      >
        {{ d.name }}
      </button>
    </div>
    <p class="rc-hint rc-deck-blurb">{{ deckInfo.blurb }}</p>

    <details v-if="deck === 'nt'" class="rc-how" :open="ntOpen" @toggle="ntOpen = ($event.target as HTMLDetailsElement).open">
      <summary>How non-towered calls work</summary>
      <ul class="rc-bullets">
        <li v-for="x in content.ntLesson" :key="x">{{ x }}</li>
      </ul>
    </details>

    <p v-if="!dealt" class="rc-hint">No cards in this deck for this airport yet.</p>

    <article v-else ref="cardEl" class="rc-card" aria-live="polite">
      <p class="rc-card-count">Card {{ dealt.pos }} of {{ dealt.of }}</p>
      <div class="rc-card-top">
        <h3>
          {{ dealt.card.title }}
          <small>Step {{ step + 1 }} of {{ dealt.card.steps.length }}</small>
        </h3>
        <button v-if="(results || shown) && isLast" type="button" class="button button-dark rc-small" @click="nextCard">
          Next card <ArrowRight aria-hidden="true" />
        </button>
        <button v-else type="button" class="button button-quiet rc-small" @click="newCard">
          <Shuffle aria-hidden="true" /> New card
        </button>
      </div>

      <!-- ATC speaks, or it is your turn to call -->
      <div v-if="isReadback" class="rc-line is-atc rc-card-say">
        <span class="rc-who">ATC says</span>
        <span v-if="hidden" class="rc-veiled">
          Listen to the call, then answer. The words stay hidden until you tap Transcript.
        </span>
        <span v-else class="rc-said">{{ fills.text(say) }}</span>
        <span v-if="canHear" class="rc-row">
          <button type="button" class="rc-chip" :aria-pressed="speakingKey === 'card'" @click="listen">
            <Square v-if="speakingKey === 'card'" aria-hidden="true" /><Play v-else aria-hidden="true" />
            {{ speakingKey === 'card' ? 'Stop' : 'Listen' }}
          </button>
          <button v-if="!results" type="button" class="rc-chip" :aria-pressed="!hidden" @click="transcript = !transcript">
            {{ hidden ? 'Transcript' : 'Hide transcript' }}
          </button>
        </span>
      </div>
      <div v-else class="rc-line is-scene">
        <span class="rc-who">Your turn</span>
        <span class="rc-said">{{ fills.text(prompt) }}</span>
      </div>
      <p v-if="speechNotice" class="rc-hint" role="status">{{ speechNotice }}</p>

      <!-- More details -->
      <template v-if="dealt.card.more">
        <button type="button" class="rc-reveal" :aria-expanded="more" @click="more = !more">
          {{ more ? 'Hide details' : 'More details' }}
        </button>
        <div v-if="more" class="rc-more">
          <p><strong>What is happening</strong> {{ fills.text(dealt.card.more.s) }}</p>
          <p><strong>Who is talking</strong> {{ fills.text(dealt.card.more.w) }}</p>
          <p v-if="dealt.card.deck === 'nt' && dealt.vals.NTAPT">
            <strong>This airport</strong> {{ dealt.vals.NTAPT }} ({{ dealt.vals.NTID }}), CTAF
            {{ dealt.vals.NTCTAF }}. {{ dealt.vals.NTINFO }}
          </p>
          <template v-if="dealt.card.more.g?.length">
            <p><strong>Phrases in this card</strong></p>
            <div class="rc-chips">
              <button v-for="w in dealt.card.more.g" :key="w" type="button" class="rc-chip" @click="emit('phrase', w)">
                {{ w }}
              </button>
            </div>
          </template>
          <p><strong>Common mistake</strong> {{ fills.text(dealt.card.more.m) }}</p>
          <p class="rc-hint">Tap a phrase to see what it means in the Glossary.</p>
        </div>
      </template>

      <!-- Your answer -->
      <div v-if="!results && !shown" class="rc-respond">
        <template v-if="canListen">
          <button
            type="button"
            class="rc-mic"
            :class="{ 'is-recording': recording }"
            :aria-label="recording ? 'Stop and use what you said' : 'Record your answer'"
            :aria-pressed="recording"
            @click="toggleMic"
          >
            <Square v-if="recording" aria-hidden="true" /><Mic v-else aria-hidden="true" />
          </button>
          <p class="rc-hint" aria-live="polite">{{ heardLive || (recording ? 'Listening… tap to stop' : 'Tap to talk') }}</p>
          <button v-if="!typing" type="button" class="rc-link" @click="typeInstead">Type your response instead</button>
        </template>
        <p v-if="notice" class="rc-hint is-error" role="status">{{ notice }}</p>
      </div>
      <label v-if="typing" class="rc-answer-field">
        <span>{{ canListen ? 'What we heard (fix it if needed)' : 'Type your response' }}</span>
        <textarea ref="answerBox" v-model="draft" rows="2" autocomplete="off" autocapitalize="none" :readonly="!!results"></textarea>
      </label>

      <RadioScratchpad
        :open="!!fast"
        :hint="fast ? 'Write the clearance here first, then read it back.' : ''"
      />

      <div v-if="!results && !shown" class="rc-row">
        <button v-if="typing" type="button" class="button button-dark" :disabled="!draft.trim()" @click="check">Send</button>
        <button type="button" class="button button-quiet" @click="showAnswer">Show answer</button>
      </div>

      <!-- Answer shown without trying -->
      <div v-if="shown" class="rc-shown">
        <span class="rc-tag">Answer shown</span>
        <p class="rc-line is-pilot"><span class="rc-who">What you say</span><span class="rc-said">{{ fills.text(example) }}</span></p>
        <ul class="rc-bullets">
          <li v-for="m in must" :key="m[0]">{{ m[0] }}</li>
        </ul>
        <p v-if="why" class="rc-callout is-why"><span><strong>Why</strong>{{ fills.text(why) }}</span></p>
        <div v-if="!isLast" class="rc-row">
          <button type="button" class="button button-dark" @click="nextStep">Next step</button>
        </div>
      </div>

      <!-- Checked answer -->
      <div v-if="results" class="rc-checked">
        <p class="rc-result" :class="allRight ? 'is-right' : 'is-wrong'" :role="allRight ? 'status' : 'alert'">
          <strong>{{ allRight ? 'Correct!' : 'Not quite' }}</strong>
          {{ allRight ? 'Readback correct.' : `ATC would say: "${tail.full}, say again." Check what is missing below.` }}
        </p>
        <ul class="rc-marks">
          <li v-for="[label, ok] in results" :key="label" :class="ok ? 'is-right' : 'is-wrong'">
            <Check v-if="ok" aria-hidden="true" /><X v-else aria-hidden="true" />
            <span>
              {{ label }}
              <template v-if="!ok">
                <strong>(missing)</strong>
                <span v-if="MISSING_REASON[label]" class="rc-reason">{{ MISSING_REASON[label] }}</span>
              </template>
            </span>
          </li>
        </ul>
        <p class="rc-line is-pilot">
          <span class="rc-who">{{ allRight ? 'You said it right. Model answer' : 'What you should have said' }}</span>
          <span class="rc-said">{{ fills.text(example) }}</span>
        </p>
        <div v-if="fast" class="rc-callout is-tip">
          <span>
            <strong>How you could write it fast</strong>
            <span class="mono rc-shortline">{{ fast.line }}</span>
            <span v-if="fast.keys.length" class="rc-hint">
              <template v-for="(k, i) in fast.keys" :key="k"><template v-if="i"> · </template><b>{{ k }}</b> {{ FAST_KEYS[k] }}</template>
            </span>
          </span>
        </div>
        <p v-if="why" class="rc-callout is-why"><span><strong>Why</strong>{{ fills.text(why) }}</span></p>
        <div class="rc-row">
          <template v-if="isLast">
            <p v-if="allRight" class="rc-nice">Nice work, ready for another?</p>
            <button type="button" class="button button-quiet" @click="tryAgain">Try this card again</button>
          </template>
          <button v-else type="button" class="button button-dark" @click="nextStep">Next step</button>
        </div>
      </div>

      <p class="rc-hint rc-finished">Cards finished this visit: {{ finished }}.</p>
    </article>
  </div>
</template>
