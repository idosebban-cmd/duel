import { canSpeak, type Speech, type SpeechPart } from '../lib/speech'

interface Props {
  speech: Speech
  id: string
  parts: SpeechPart[]
  /** Said by screen readers, and shown next to the icon unless `iconOnly`. */
  label: string
  iconOnly?: boolean
}

export function SpeakButton({ speech, id, parts, label, iconOnly }: Props) {
  if (!canSpeak) return null
  const active = speech.playing?.button === id
  return (
    <button
      type="button"
      onClick={() => speech.toggle(id, parts)}
      aria-label={active ? 'Stop reading' : label}
      className={`inline-flex min-h-12 min-w-12 shrink-0 items-center justify-center gap-2 rounded-full border-2 border-ink font-display text-lg font-medium transition-colors ${
        active ? 'bg-ink text-white' : 'bg-white text-ink hover:bg-sun'
      } ${iconOnly ? '' : 'px-5'}`}
    >
      <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {active ? (
          <rect x="7" y="7" width="10" height="10" rx="1.5" fill="currentColor" />
        ) : (
          <>
            <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor" />
            <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11" />
          </>
        )}
      </svg>
      {!iconOnly && <span>{active ? 'Stop' : label}</span>}
    </button>
  )
}
