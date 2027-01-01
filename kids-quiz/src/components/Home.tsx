import { useMemo, useState } from 'react'
import { DISCIPLINES, disciplineById } from '../data/disciplines'
import { TOPICS } from '../data/quizzes'
import type { DisciplineId, Topic } from '../data/types'
import { MIX_ID, type useProgress } from '../lib/progress'
import { MIX, navigate, topicPath } from '../lib/route'
import { Stars } from './Stars'

type Progress = ReturnType<typeof useProgress>['progress']

const searchText = new Map(
  TOPICS.map((t) => [
    t.id,
    [t.title, t.blurb, disciplineById[t.disciplineId].label, ...t.questions.map((q) => q.q)].join(' ').toLowerCase(),
  ]),
)

export function Home({ progress }: { progress: Progress }) {
  const [filter, setFilter] = useState<DisciplineId | 'all'>('all')
  const [search, setSearch] = useState('')

  const words = search.toLowerCase().split(/\s+/).filter(Boolean)
  const shown = useMemo(
    () =>
      TOPICS.filter(
        (t) =>
          (filter === 'all' || t.disciplineId === filter) &&
          words.every((w) => searchText.get(t.id)!.includes(w)),
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `words` is derived from `search`
    [filter, search],
  )

  const finished = TOPICS.filter((t) => progress[t.id]).length
  const stars = TOPICS.reduce((sum, t) => sum + (progress[t.id]?.stars ?? 0), 0)
  const mixBest = progress[MIX_ID]?.best['10']

  return (
    <div className="mx-auto max-w-6xl px-4 pt-6 pb-16 sm:px-6">
      <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <h1 className="font-display text-4xl font-bold sm:text-5xl">Wonder Why</h1>
        <p className="flex items-center gap-4 font-display text-lg font-medium">
          <span>⭐ {stars} {stars === 1 ? 'star' : 'stars'}</span>
          <span>🏅 {finished} of {TOPICS.length} badges</span>
        </p>
      </header>

      <button
        type="button"
        onClick={() => navigate(MIX)}
        className="mt-6 flex w-full items-center gap-4 rounded-3xl border-b-8 border-sun-deep bg-sun px-5 py-5 text-left transition-transform hover:-translate-y-0.5 active:translate-y-1 active:border-b-4 sm:gap-6 sm:px-8"
      >
        <span className="text-5xl sm:text-6xl" aria-hidden="true">🎲</span>
        <span>
          <span className="block font-display text-2xl font-semibold sm:text-3xl">Surprise Mix</span>
          <span className="block text-base sm:text-lg">10 random questions about absolutely everything</span>
          {mixBest !== undefined && <span className="block text-base font-bold">Your best: {mixBest} of 10</span>}
        </span>
      </button>

      <div className="mt-8 flex flex-col gap-4">
        <label className="relative block">
          <span className="sr-only">Search topics and questions</span>
          <span className="absolute top-1/2 left-5 -translate-y-1/2 text-xl" aria-hidden="true">🔍</span>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Try sharks or trains"
            className="h-14 w-full rounded-full border-2 border-ink bg-white pr-5 pl-14 text-lg placeholder:text-ink-soft"
          />
        </label>
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Choose a subject">
          <FilterTab active={filter === 'all'} onClick={() => setFilter('all')} color="var(--color-ink)">
            All
          </FilterTab>
          {DISCIPLINES.map((d) => (
            <FilterTab key={d.id} active={filter === d.id} onClick={() => setFilter(d.id)} color={d.color}>
              <span aria-hidden="true">{d.emoji}</span> {d.label}
            </FilterTab>
          ))}
        </div>
      </div>

      <p className="sr-only" role="status">{shown.length} topics shown</p>
      {shown.length > 0 ? (
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((t) => (
            <TopicCard key={t.id} topic={t} progress={progress[t.id]} />
          ))}
        </ul>
      ) : (
        <div className="mt-6 rounded-3xl bg-white px-6 py-12 text-center">
          <p className="font-display text-2xl font-semibold">No quizzes match that search</p>
          <p className="mt-2 text-lg">Try a shorter word, or look through every topic.</p>
          <button
            type="button"
            onClick={() => {
              setSearch('')
              setFilter('all')
            }}
            className="mt-5 min-h-12 rounded-full bg-ink px-6 font-display text-lg font-medium text-white"
          >
            Show all topics
          </button>
        </div>
      )}
    </div>
  )
}

function FilterTab(props: { active: boolean; onClick: () => void; color: string; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={props.active}
      onClick={props.onClick}
      style={{ borderColor: props.color, ...(props.active ? { background: props.color, color: 'white' } : { color: props.color }) }}
      className="min-h-12 shrink-0 rounded-full border-2 bg-white px-4 font-display text-lg font-medium whitespace-nowrap"
    >
      {props.children}
    </button>
  )
}

function TopicCard({ topic, progress }: { topic: Topic; progress?: Progress[string] }) {
  const { color, tint } = disciplineById[topic.disciplineId]
  const best = progress && Object.entries(progress.best).map(([total, score]) => `${score} of ${total}`)
  return (
    <li className="flex flex-col overflow-hidden rounded-3xl bg-white">
      <div className="relative flex h-28 items-center justify-center" style={{ background: tint }}>
        <span className="text-6xl" aria-hidden="true">{topic.emoji}</span>
        {progress && (
          <span className="absolute top-3 right-3 rounded-full bg-good px-3 py-1 font-display text-sm font-medium text-white">
            🏅 Done
          </span>
        )}
      </div>
      <div className="flex grow flex-col p-5">
        <h2 className="font-display text-2xl leading-tight font-semibold text-balance">{topic.title}</h2>
        <p className="mt-1 text-base leading-snug text-ink-soft">{topic.blurb}</p>
        <div className="mt-3 mb-4 flex min-h-7 flex-wrap items-center gap-x-3 text-base">
          <Stars earned={progress?.stars ?? 0} className="text-2xl" />
          {best && <span className="font-bold">Best: {best.join(', ')}</span>}
        </div>
        <div className="mt-auto grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => navigate(topicPath(topic.id, 5))}
            aria-label={`${topic.title}: quick round, 5 questions`}
            style={{ borderColor: color, color }}
            className="min-h-14 rounded-2xl border-2 font-display text-xl font-semibold hover:bg-sky"
          >
            Quick 5
          </button>
          <button
            type="button"
            onClick={() => navigate(topicPath(topic.id, 10))}
            aria-label={`${topic.title}: full round, 10 questions`}
            style={{ background: color }}
            className="min-h-14 rounded-2xl font-display text-xl font-semibold text-white hover:brightness-110"
          >
            Full 10
          </button>
        </div>
      </div>
    </li>
  )
}
