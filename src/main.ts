import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './style.css'
import './landing.css'
import './site.css'
import './brand.css'
import './radio.css'
import './responsive.css'
import './theme.css'

createApp(App).use(router).mount('#app')

// How long the welcome screen from index.html stays up at minimum (counted
// from page start), so its animation can play. Slow loads add no extra wait.
// The full welcome plays once per visit; later loads get the quick version.
const WELCOME_MS = 2400
const QUICK_MS = 700
const WELCOMED_KEY = 'cfi-welcomed'

// Fade out the welcome screen once the first page is ready.
router.isReady().finally(async () => {
  const splash = document.getElementById('boot-splash')
  if (!splash) return
  const minMs = splash.classList.contains('is-quick') ? QUICK_MS : WELCOME_MS
  const remaining = minMs - performance.now()
  if (remaining > 0) await new Promise((resolve) => setTimeout(resolve, remaining))
  try {
    sessionStorage.setItem(WELCOMED_KEY, '1')
  } catch {
    // Private mode or storage blocked: the full welcome just plays again next time.
  }
  splash.classList.add('is-done')
  splash.addEventListener('transitionend', (e) => e.target === splash && splash.remove())
  // Fallback in case the transition never fires (e.g. reduced motion).
  setTimeout(() => splash.remove(), 800)
})
