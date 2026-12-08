// Reading ATC calls and the ATIS aloud with the browser's own voice.

import { ref } from 'vue'
import type { TailInfo } from './fill'
import { speechChunks, spoken } from './practice'

export const canSpeak = () =>
  typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined'

/** Which button's text is being read now, if any. */
export const speakingKey = ref<string | null>(null)
/** A short message when the voice could not play. */
export const speechNotice = ref('')

let token = 0
let voice: SpeechSynthesisVoice | null = null

function pickVoice() {
  try {
    const voices = window.speechSynthesis.getVoices() ?? []
    voice = voices.find((v) => /^en[-_]US/i.test(v.lang)) ?? voices.find((v) => /^en/i.test(v.lang)) ?? null
  } catch {
    voice = null
  }
}

if (canSpeak()) {
  pickVoice()
  window.speechSynthesis.addEventListener?.('voiceschanged', pickVoice)
}

export function stopSpeaking() {
  token++
  speakingKey.value = null
  try {
    if (canSpeak()) window.speechSynthesis.cancel()
  } catch {
    // Nothing to stop.
  }
}

/** Read `text` aloud. Placeholders such as {CS} are spelled out the way you say them on the radio. */
export function speak(text: string, key: string, tail: TailInfo) {
  speechNotice.value = ''
  if (!canSpeak()) {
    speechNotice.value = 'This device cannot read aloud.'
    return
  }
  try {
    const synth = window.speechSynthesis
    const busy = synth.speaking || synth.pending
    synth.cancel()
    const mine = ++token
    speakingKey.value = key
    if (!voice) pickVoice()
    const chunks = speechChunks(spoken(text, tail))
    let started = false
    let i = 0
    const done = () => {
      if (mine === token) speakingKey.value = null
    }
    const next = () => {
      if (mine !== token) return
      if (i >= chunks.length) {
        done()
        return
      }
      const u = new SpeechSynthesisUtterance(chunks[i++])
      u.rate = 1.15
      u.lang = 'en-US'
      if (voice) u.voice = voice
      u.onstart = () => {
        started = true
      }
      u.onend = next
      u.onerror = done
      synth.speak(u)
    }
    if (busy) window.setTimeout(next, 80)
    else next()
    window.setTimeout(() => {
      if (mine === token && !started) {
        speechNotice.value = 'No sound? Check that your phone is not on silent and the volume is up.'
      }
    }, 3000)
  } catch (error) {
    console.error('Could not play the voice.', error)
    speakingKey.value = null
    speechNotice.value = 'Could not play the voice.'
  }
}
