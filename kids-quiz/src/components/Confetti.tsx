import { useState } from 'react'

const COLORS = ['#ffcf3f', '#0b6bb0', '#bd2c4b', '#1b7443', '#ff8b3d', '#8d5bd6']

export function Confetti({ pieces }: { pieces: number }) {
  const [bits] = useState(() =>
    Array.from({ length: pieces }, (_, i) => ({
      left: Math.random() * 100,
      size: 8 + Math.random() * 10,
      delay: Math.random() * 1.2,
      duration: 2.6 + Math.random() * 2.4,
      drift: `${Math.random() * 200 - 100}px`,
      turn: `${360 + Math.random() * 900}deg`,
      color: COLORS[i % COLORS.length],
      round: i % 3 === 0,
    })),
  )
  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden motion-reduce:hidden" aria-hidden="true">
      {bits.map((b, i) => (
        <span
          key={i}
          className="absolute top-0 animate-fall [animation-fill-mode:both]"
          style={
            {
              left: `${b.left}%`,
              width: b.size,
              height: b.round ? b.size : b.size * 1.7,
              borderRadius: b.round ? '50%' : 2,
              background: b.color,
              animationDelay: `${b.delay}s`,
              animationDuration: `${b.duration}s`,
              '--drift': b.drift,
              '--turn': b.turn,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  )
}
