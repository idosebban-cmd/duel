import type { Discipline, DisciplineId } from './types'

/** Each id matches a folder name inside src/data/quizzes/. */
export const DISCIPLINES: Discipline[] = [
  { id: 'geography', label: 'Geography', emoji: '🌍', color: '#0b6bb0', tint: '#cfe8fa' },
  { id: 'engineering', label: 'Engineering', emoji: '🏗️', color: '#b04a08', tint: '#ffe0c7' },
  { id: 'everyday', label: 'Everyday World', emoji: '📦', color: '#6d3fb0', tint: '#e6daf8' },
  { id: 'science', label: 'Science', emoji: '🚀', color: '#27408f', tint: '#d5def8' },
  { id: 'nature', label: 'Nature', emoji: '🐙', color: '#1b7443', tint: '#cdf0da' },
  { id: 'body', label: 'Body & Food', emoji: '🦴', color: '#bd2c4b', tint: '#fcd9e0' },
  { id: 'arts', label: 'Arts', emoji: '🎻', color: '#a12d7b', tint: '#f8d8ed' },
  { id: 'history', label: 'History', emoji: '🏰', color: '#80540f', tint: '#f5e4bf' },
]

export const disciplineById = Object.fromEntries(
  DISCIPLINES.map((d) => [d.id, d]),
) as Record<DisciplineId, Discipline>
