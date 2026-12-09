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

// Keep the splash up at least this long (counted from page start) so it
// doesn't just flash on fast connections. Slow loads add no extra wait.
const MIN_SPLASH_MS = 800

// Fade out the boot splash from index.html once the first page is ready.
router.isReady().finally(async () => {
  const splash = document.getElementById('boot-splash')
  if (!splash) return
  const remaining = MIN_SPLASH_MS - performance.now()
  if (remaining > 0) await new Promise((resolve) => setTimeout(resolve, remaining))
  splash.classList.add('is-done')
  splash.addEventListener('transitionend', () => splash.remove(), { once: true })
  // Fallback in case the transition never fires (e.g. reduced motion).
  setTimeout(() => splash.remove(), 600)
})
