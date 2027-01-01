import { useEffect, useState } from 'react'

export type Route =
  | { screen: 'home' }
  | { screen: 'topic'; topicId: string; length: number }
  | { screen: 'mix' }

export const HOME = '#topics'
export const MIX = '#surprise-mix'
export const topicPath = (topicId: string, length: number) => `#quiz-${topicId}-${length}`

function parse(hash: string): Route {
  if (hash === MIX) return { screen: 'mix' }
  const match = /^#quiz-(.+)-(5|10)$/.exec(hash)
  return match ? { screen: 'topic', topicId: match[1], length: Number(match[2]) } : { screen: 'home' }
}

export function navigate(path: string) {
  window.location.hash = path
}

/** Plain #names (claude.ai pages allow nothing fancier), so a tablet's back gesture returns to the topics instead of closing the app. */
export function useRoute(): Route {
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const onChange = () => {
      setHash(window.location.hash)
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return parse(hash)
}
