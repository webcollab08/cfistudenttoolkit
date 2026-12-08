// Loads Cloudflare Turnstile once and shares it between widgets.
// Docs: https://developers.cloudflare.com/turnstile/get-started/client-side-rendering/

export interface TurnstileOptions {
  sitekey: string
  action?: string
  theme?: 'light' | 'dark' | 'auto'
  size?: 'normal' | 'flexible' | 'compact'
  callback?: (token: string) => void
  'expired-callback'?: () => void
  'timeout-callback'?: () => void
  'error-callback'?: (code: string) => void
}

export interface TurnstileApi {
  render(container: HTMLElement, options: TurnstileOptions): string
  reset(widgetId?: string): void
  remove(widgetId: string): void
}

declare global {
  interface Window {
    turnstile?: TurnstileApi
  }
}

// Cloudflare's published test key: always passes, for local development only.
export const TURNSTILE_TEST_SITE_KEY = '1x00000000000000000000AA'

const SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'

let loading: Promise<TurnstileApi> | null = null

export function loadTurnstile(): Promise<TurnstileApi> {
  if (window.turnstile) return Promise.resolve(window.turnstile)
  if (loading) return loading

  loading = new Promise<TurnstileApi>((resolve, reject) => {
    const script = document.createElement('script')
    script.src = SCRIPT_SRC
    script.async = true
    script.defer = true
    script.onload = () => {
      if (window.turnstile) resolve(window.turnstile)
      else reject(new Error('Turnstile script loaded but window.turnstile is missing.'))
    }
    script.onerror = () => {
      loading = null
      reject(new Error('Could not load the Cloudflare Turnstile script.'))
    }
    document.head.appendChild(script)
  })
  return loading
}

export function turnstileSiteKey(): string {
  const configured = import.meta.env.VITE_TURNSTILE_SITE_KEY?.trim()
  if (configured) return configured
  return import.meta.env.DEV ? TURNSTILE_TEST_SITE_KEY : ''
}
