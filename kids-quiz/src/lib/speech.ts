import { useCallback, useEffect, useRef, useState } from 'react'

export interface SpeechPart {
  /** Which bit of the screen is being read, so it can light up. */
  id: string
  text: string
}

export const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window

function pickVoice(): SpeechSynthesisVoice | undefined {
  const voices = speechSynthesis.getVoices()
  const isGb = (v: SpeechSynthesisVoice) => /^en[-_]GB/i.test(v.lang)
  // On-device voices keep working offline.
  return (
    voices.find((v) => isGb(v) && v.localService) ??
    voices.find((v) => /^en/i.test(v.lang) && v.localService) ??
    voices.find(isGb)
  )
}

/** Chrome cuts off long utterances, so speak one sentence at a time. */
function toSentences(text: string): string[] {
  return text.split(/(?<=[.!?]['’]?)\s+/).filter(Boolean)
}

export function useSpeech() {
  const [playing, setPlaying] = useState<{ button: string; part: string } | null>(null)
  const run = useRef(0)

  const stop = useCallback(() => {
    run.current++
    if (canSpeak) speechSynthesis.cancel()
    setPlaying(null)
  }, [])

  /** Reads the parts in order. Pressing the button that is already reading stops it. */
  const toggle = useCallback(
    (button: string, parts: SpeechPart[]) => {
      const wasPlaying = playing?.button === button
      stop()
      if (!canSpeak || wasPlaying) return

      const thisRun = run.current
      const voice = pickVoice()
      const queue = parts.flatMap((p) => toSentences(p.text).map((text) => ({ part: p.id, text })))
      setPlaying({ button, part: queue[0].part })

      queue.forEach(({ part, text }, i) => {
        const utterance = new SpeechSynthesisUtterance(text)
        utterance.lang = 'en-GB'
        if (voice) utterance.voice = voice
        utterance.rate = 0.92
        utterance.onstart = () => {
          if (run.current === thisRun) setPlaying({ button, part })
        }
        utterance.onend = () => {
          if (run.current === thisRun && i === queue.length - 1) setPlaying(null)
        }
        utterance.onerror = (event) => {
          if (run.current !== thisRun) return
          console.warn('Read aloud stopped:', event.error)
          stop()
        }
        speechSynthesis.speak(utterance)
      })
    },
    [playing, stop],
  )

  useEffect(() => {
    // Asking early makes some browsers load their voice list before the first tap.
    if (canSpeak) speechSynthesis.getVoices()
    return stop
  }, [stop])

  return { playing, toggle, stop }
}

export type Speech = ReturnType<typeof useSpeech>
