import { starsFor } from '../lib/round'
import { HOME, navigate } from '../lib/route'
import { Confetti } from './Confetti'
import { Stars } from './Stars'

interface Props {
  title: string
  emoji: string
  score: number
  total: number
  onPlayAgain: () => void
}

function message(score: number, total: number): string {
  if (score === total) return 'Every single one right! You could teach this topic.'
  const stars = starsFor(score, total)
  if (stars === 3) return 'Wow, so close to perfect! You really know your stuff.'
  if (stars === 2) return 'Great work! You know a lot, and you learned some new things too.'
  return 'You finished, and now you know facts most grown-ups don’t. Have another go!'
}

export function Results({ title, emoji, score, total, onPlayAgain }: Props) {
  const stars = starsFor(score, total)
  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col items-center justify-center px-4 py-10 text-center">
      <Confetti pieces={30 + stars * 35} />
      <p className="font-display text-xl font-medium">
        <span aria-hidden="true">{emoji}</span> {title}
      </p>
      <h1 className="mt-3 font-display text-6xl font-bold sm:text-7xl">
        {score} of {total}
      </h1>
      <Stars earned={stars} className="mt-5 text-7xl" />
      <p className="mt-6 text-2xl leading-snug text-balance">{message(score, total)}</p>
      <div className="mt-9 grid w-full gap-4 sm:grid-cols-2">
        <button
          type="button"
          onClick={onPlayAgain}
          className="min-h-16 rounded-2xl border-b-8 border-sun-deep bg-sun px-4 font-display text-2xl font-semibold active:translate-y-1 active:border-b-4"
        >
          Play again
        </button>
        <button
          type="button"
          onClick={() => navigate(HOME)}
          className="min-h-16 rounded-2xl border-b-8 border-black/40 bg-ink px-4 font-display text-2xl font-semibold text-white active:translate-y-1 active:border-b-4"
        >
          Explore more topics
        </button>
      </div>
    </main>
  )
}
