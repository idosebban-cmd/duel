import { DISCIPLINES } from '../data/disciplines'
import { TOPICS } from '../data/quizzes'
import type { Option, Question, Topic } from '../data/types'

export interface RoundOption extends Option {
  correct: boolean
}

export interface RoundQuestion {
  q: string
  hint: string
  options: RoundOption[]
  topic: Topic
}

export function shuffle<T>(items: readonly T[]): T[] {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

function toRoundQuestion(topic: Topic, question: Question): RoundQuestion {
  return {
    q: question.q,
    hint: question.hint,
    topic,
    options: shuffle([
      { ...question.answer, correct: true },
      ...question.decoys.map((d) => ({ ...d, correct: false })),
    ]),
  }
}

export function buildTopicRound(topic: Topic, length: number): RoundQuestion[] {
  return shuffle(topic.questions)
    .slice(0, length)
    .map((q) => toRoundQuestion(topic, q))
}

/** One question from every discipline first, then random extras, so a mix always feels mixed. */
export function buildMixRound(length = 10): RoundQuestion[] {
  const pool = shuffle(TOPICS.flatMap((topic) => topic.questions.map((question) => ({ topic, question }))))
  const firsts = DISCIPLINES.flatMap((d) => pool.find((p) => p.topic.disciplineId === d.id) ?? [])
  const extras = pool.filter((p) => !firsts.includes(p))
  return shuffle([...firsts, ...extras].slice(0, length)).map((p) => toRoundQuestion(p.topic, p.question))
}

export function starsFor(score: number, total: number): number {
  const share = score / total
  if (share >= 0.9) return 3
  if (share >= 0.6) return 2
  return 1
}
