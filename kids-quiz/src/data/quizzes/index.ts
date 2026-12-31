import { DISCIPLINES } from '../disciplines'
import type { QuizFile, Topic } from '../types'

// Every file at ./<discipline>/<number>-<topic-id>.ts is picked up automatically.
// To add a topic, drop a new file in the right folder. Nothing here needs editing.
const files = import.meta.glob<QuizFile>('./*/*.ts', { eager: true, import: 'default' })

function toTopic(path: string, file: QuizFile): Topic & { order: number } {
  const match = /^\.\/([^/]+)\/(\d+)-(.+)\.ts$/.exec(path)
  const discipline = DISCIPLINES.find((d) => d.id === match?.[1])
  if (!match || !discipline) {
    throw new Error(
      `Quiz file "${path}" should be named like ./science/31-my-topic.ts, in one of these folders: ` +
        DISCIPLINES.map((d) => d.id).join(', '),
    )
  }
  return { ...file, id: match[3], disciplineId: discipline.id, order: Number(match[2]) }
}

export const TOPICS: Topic[] = Object.entries(files)
  .map(([path, file]) => toTopic(path, file))
  .sort((a, b) => a.order - b.order)

export const topicById = new Map(TOPICS.map((t) => [t.id, t]))
