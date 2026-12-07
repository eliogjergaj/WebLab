import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}

/**
 * false while the prerendered HTML is being hydrated (and on the server),
 * true afterwards. Use it for values the static HTML cannot know, such as
 * the query string, so the first client render matches the server HTML.
 */
export function useHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  )
}
