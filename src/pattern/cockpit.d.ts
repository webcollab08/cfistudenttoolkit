import type { PatternOptions } from './app.js'
/** Mounts the Cockpit View into root (which must already hold cockpit.html). Returns a cleanup function. */
export function mountCockpit(root: HTMLElement, options: PatternOptions): () => void
