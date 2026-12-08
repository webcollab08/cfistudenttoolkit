import { inject, type InjectionKey } from 'vue'
import type { SessionId } from './data/offers'

export type OpenBooking = (session?: SessionId, topicIds?: string[]) => void

// App.vue owns the single booking dialog and provides this opener to every page.
export const openBookingKey: InjectionKey<OpenBooking> = Symbol('openBooking')

export function useBooking(): OpenBooking {
  const open = inject(openBookingKey)
  if (!open) throw new Error('useBooking() needs App.vue to provide openBookingKey.')
  return open
}
