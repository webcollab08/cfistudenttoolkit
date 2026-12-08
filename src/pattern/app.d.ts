export interface PatternOptions {
  /** Change the address hash (''/'#lessons'/'#practice'…) through the router. */
  go: (hash: string) => void
}
/** Mounts the Traffic Pattern Trainer into root (which must already hold markup.html). Returns a cleanup function. */
export function mountPattern(root: HTMLElement, options: PatternOptions): () => void
