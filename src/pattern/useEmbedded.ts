import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import type { PatternOptions } from './app.js'

type Mount = (root: HTMLElement, options: PatternOptions) => () => void

/**
 * Mounts one of the converted pattern apps into a Vue page: adds its scoped styles once,
 * fills in the markup, keeps internal links in the router, and cleans up on leave.
 */
export function useEmbedded(options: { styleId: string; css: string; markup: string; path: string; mount: Mount; onLeave?: () => void }) {
  const router = useRouter()
  const root = ref<HTMLElement | null>(null)
  let cleanup: (() => void) | null = null

  function onClick(event: MouseEvent) {
    const link = (event.target as HTMLElement | null)?.closest?.('a[href^="/"]') as HTMLAnchorElement | null
    if (!link || link.target || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return
    event.preventDefault()
    router.push(link.getAttribute('href')!)
  }

  onMounted(() => {
    const el = root.value
    if (!el) return
    if (!document.getElementById(options.styleId)) {
      const style = document.createElement('style')
      style.id = options.styleId
      style.textContent = options.css
      document.head.appendChild(style)
    }
    el.innerHTML = options.markup
    el.addEventListener('click', onClick)
    cleanup = options.mount(el, {
      go: (hash) => {
        router.push({ path: options.path, hash })
      },
    })
  })

  onBeforeUnmount(() => {
    root.value?.removeEventListener('click', onClick)
    cleanup?.()
    cleanup = null
    options.onLeave?.()
  })

  return root
}
