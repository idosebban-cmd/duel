import { useCallback, useState } from 'react'
import { starsFor } from './round'

export const MIX_ID = 'surprise-mix'
const KEY = 'wonder-why:progress:v1'

export interface TopicProgress {
  stars: number
  /** Best score for each round length, e.g. { "5": 4, "10": 9 }. */
  best: Record<string, number>
}

type Progress = Record<string, TopicProgress>

function load(): Progress {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(KEY) ?? '{}')
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? (parsed as Progress) : {}
  } catch (error) {
    console.warn('Could not read saved progress, starting fresh.', error)
    return {}
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<Progress>(load)

  const record = useCallback(
    (id: string, score: number, total: number) => {
      const old = progress[id]
      const next: Progress = {
        ...progress,
        [id]: {
          stars: Math.max(old?.stars ?? 0, starsFor(score, total)),
          best: { ...old?.best, [total]: Math.max(old?.best?.[total] ?? 0, score) },
        },
      }
      setProgress(next)
      try {
        localStorage.setItem(KEY, JSON.stringify(next))
      } catch (error) {
        console.warn('Could not save progress. Scores will last until the page closes.', error)
      }
    },
    [progress],
  )

  return { progress, record }
}
