import { useEffect, useRef, useState } from 'react'
import { disciplineById } from '../data/disciplines'
import type { RoundOption, RoundQuestion } from '../lib/round'
import { HOME, navigate } from '../lib/route'
import { useSpeech, type Speech, type SpeechPart } from '../lib/speech'
import { Results } from './Results'
import { SpeakButton } from './SpeakButton'

interface Props {
  title: string
  emoji: string
  makeRound: () => RoundQuestion[]
  onFinish: (score: number, total: number) => void
  onPlayAgain: () => void
}

const CARD_COLORS = [
  { tint: '#cbe6fb', color: '#0b6bb0' },
  { tint: '#ffeaa0', color: '#7d5700' },
  { tint: '#fbd3e6', color: '#a12d6b' },
  { tint: '#dcd3fa', color: '#5b3fb0' },
]
const LETTERS = ['A', 'B', 'C', 'D']

const praise = ['Correct!', 'Correct! Brilliant thinking.', 'Correct! You worked it out.', 'Correct! Super spotting.']

export function Quiz({ title, emoji, makeRound, onFinish, onPlayAgain }: Props) {
  const [round] = useState(makeRound)
  const [index, setIndex] = useState(0)
  const [chosen, setChosen] = useState<RoundOption | null>(null)
  const [score, setScore] = useState(0)
  const [hintOpen, setHintOpen] = useState(false)
  const [done, setDone] = useState(false)
  const speech = useSpeech()
  const heading = useRef<HTMLHeadingElement>(null)
  const feedback = useRef<HTMLDivElement>(null)

  useEffect(() => {
    heading.current?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [index])

  useEffect(() => {
    if (!chosen) return
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    feedback.current?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'nearest' })
  }, [chosen])

  if (done) {
    return <Results title={title} emoji={emoji} score={score} total={round.length} onPlayAgain={onPlayAgain} />
  }

  const question = round[index]
  const discipline = disciplineById[question.topic.disciplineId]
  const isLast = index === round.length - 1
  const answer = question.options.find((o) => o.correct)!

  const choose = (option: RoundOption) => {
    if (chosen) return
    speech.stop()
    setChosen(option)
    if (option.correct) setScore((s) => s + 1)
  }

  const next = () => {
    speech.stop()
    if (isLast) {
      onFinish(score, round.length)
      setDone(true)
      window.scrollTo(0, 0)
      return
    }
    setChosen(null)
    setHintOpen(false)
    setIndex(index + 1)
  }

  const optionPart = (o: RoundOption, i: number): SpeechPart => ({ id: `option-${i}`, text: `${LETTERS[i]}. ${o.text}` })

  return (
    <div className="mx-auto flex min-h-dvh max-w-4xl flex-col px-4 pt-4 sm:px-6">
      <header>
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate(HOME)}
            className="min-h-12 rounded-full bg-white px-5 font-display text-lg font-medium hover:bg-sun"
          >
            ← Topics
          </button>
          <p className="font-display text-xl font-semibold" aria-live="polite">
            ⭐ {score} <span className="font-medium">right</span>
          </p>
        </div>
        <div className="mt-4 flex items-center gap-4">
          <p className="shrink-0 font-display text-lg font-medium" id="progress-label">
            Question {index + 1} of {round.length}
          </p>
          <div
            role="progressbar"
            aria-labelledby="progress-label"
            aria-valuemin={0}
            aria-valuemax={round.length}
            aria-valuenow={index + (chosen ? 1 : 0)}
            className="h-4 grow overflow-hidden rounded-full bg-white"
          >
            <div
              className="h-full rounded-full transition-[width] duration-500"
              style={{ width: `${((index + (chosen ? 1 : 0)) / round.length) * 100}%`, background: discipline.color }}
            />
          </div>
        </div>
      </header>

      <main className="mt-6 grow">
        <p
          className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-display text-base font-medium text-white"
          style={{ background: discipline.color }}
        >
          <span aria-hidden="true">{question.topic.emoji}</span> {question.topic.title}
        </p>
        <h1
          ref={heading}
          tabIndex={-1}
          className={`mt-3 -mx-2 rounded-2xl px-2 py-1 font-display text-[1.65rem] leading-snug font-semibold text-pretty sm:text-4xl sm:leading-tight ${
            speech.playing?.part === 'question' ? 'bg-sun' : ''
          }`}
        >
          {question.q}
        </h1>

        <div className="mt-4 flex flex-wrap gap-3">
          <SpeakButton
            speech={speech}
            id="all"
            label="Read aloud"
            parts={[{ id: 'question', text: question.q }, ...question.options.map(optionPart)]}
          />
          {!chosen && !hintOpen && (
            <button
              type="button"
              onClick={() => setHintOpen(true)}
              className="min-h-12 rounded-full border-2 border-ink bg-white px-5 font-display text-lg font-medium hover:bg-sun"
            >
              💡 Need a hint?
            </button>
          )}
        </div>

        {hintOpen && (
          <div className="mt-4 flex animate-pop items-center gap-3 rounded-2xl bg-white p-4" role="status">
            <p className="grow text-lg leading-snug">
              <strong>💡 Hint:</strong> {question.hint}
            </p>
            <SpeakButton speech={speech} id="hint" label="Read the hint" iconOnly parts={[{ id: 'hint', text: question.hint }]} />
          </div>
        )}

        <ul className="mt-5 grid gap-3 sm:grid-cols-2 sm:gap-4">
          {question.options.map((option, i) => (
            <OptionCard
              key={option.text}
              option={option}
              index={i}
              chosen={chosen}
              speech={speech}
              part={optionPart(option, i)}
              onChoose={() => choose(option)}
            />
          ))}
        </ul>

        {chosen && (
          <div ref={feedback} className="mt-5 scroll-mb-32 space-y-4" role="status">
            <Feedback
              speech={speech}
              id="chosen"
              good={chosen.correct}
              heading={chosen.correct ? praise[index % praise.length] : `Not quite! You picked: ${chosen.text}`}
              option={chosen}
            />
            {!chosen.correct && (
              <Feedback speech={speech} id="answer" good heading={`The right answer: ${answer.text}`} option={answer} />
            )}
          </div>
        )}
      </main>

      {chosen ? (
        <div className="sticky bottom-0 -mx-4 mt-6 bg-sky/95 px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] sm:-mx-6 sm:px-6">
          <button
            type="button"
            onClick={next}
            className="min-h-16 w-full rounded-2xl border-b-8 border-black/40 bg-ink font-display text-2xl font-semibold text-white active:translate-y-1 active:border-b-4"
          >
            {isLast ? 'See my results →' : 'Next question →'}
          </button>
        </div>
      ) : (
        <div className="h-10" />
      )}
    </div>
  )
}

interface OptionCardProps {
  option: RoundOption
  index: number
  chosen: RoundOption | null
  speech: Speech
  part: SpeechPart
  onChoose: () => void
}

function OptionCard({ option, index, chosen, speech, part, onChoose }: OptionCardProps) {
  const { tint, color } = CARD_COLORS[index]
  const isChosen = chosen === option
  const verdict = chosen && option.correct ? 'good' : isChosen ? 'oops' : null
  const reading = speech.playing?.part === part.id

  const background =
    verdict === 'good' ? 'var(--color-good-tint)' : verdict === 'oops' ? 'var(--color-oops-tint)' : tint
  const edge = verdict === 'good' ? 'var(--color-good)' : verdict === 'oops' ? 'var(--color-oops)' : color
  const fadeOut = chosen && !verdict

  return (
    <li
      className={`flex items-center gap-2 rounded-3xl border-4 pr-3 transition-opacity ${fadeOut ? 'opacity-55' : ''} ${
        reading ? 'ring-4 ring-ink' : ''
      }`}
      style={{ background, borderColor: verdict ? edge : 'transparent' }}
    >
      <button
        type="button"
        onClick={onChoose}
        aria-disabled={chosen !== null}
        className={`flex min-h-24 grow items-center gap-4 self-stretch rounded-3xl py-4 pl-4 text-left ${chosen ? 'cursor-default' : ''}`}
      >
        <span
          className="flex size-11 shrink-0 items-center justify-center rounded-full font-display text-xl font-semibold text-white"
          style={{ background: edge }}
          aria-hidden="true"
        >
          {verdict === 'good' ? '✓' : verdict === 'oops' ? '✗' : LETTERS[index]}
        </span>
        <span className="text-lg leading-snug font-bold sm:text-xl sm:leading-snug">
          {option.text}
          {verdict === 'good' && <span className="sr-only"> (correct answer)</span>}
          {verdict === 'oops' && <span className="sr-only"> (your answer, not correct)</span>}
        </span>
      </button>
      {!chosen && (
        <SpeakButton speech={speech} id={part.id} label={`Read answer ${LETTERS[index]}`} iconOnly parts={[part]} />
      )}
    </li>
  )
}

interface FeedbackProps {
  speech: Speech
  id: string
  good: boolean
  heading: string
  option: RoundOption
}

function Feedback({ speech, id, good, heading, option }: FeedbackProps) {
  return (
    <section
      className="animate-pop rounded-3xl border-l-[12px] bg-white p-5"
      style={{ borderColor: good ? 'var(--color-good)' : 'var(--color-oops)' }}
    >
      <div className="flex items-start justify-between gap-3">
        <h2 className={`pt-2 font-display text-2xl leading-tight font-semibold ${good ? 'text-good' : 'text-oops'}`}>
          {heading}
        </h2>
        <SpeakButton
          speech={speech}
          id={id}
          label="Read this"
          iconOnly
          parts={[{ id, text: `${/[.!?]$/.test(heading) ? heading : `${heading}.`} ${option.why} Fun fact: ${option.fact}` }]}
        />
      </div>
      <p className="mt-2 text-lg leading-relaxed">{option.why}</p>
      <p className="mt-3 rounded-2xl bg-sun/35 px-4 py-3 text-lg leading-relaxed">
        <strong className="font-display font-semibold">Fun fact:</strong> {option.fact}
      </p>
    </section>
  )
}
