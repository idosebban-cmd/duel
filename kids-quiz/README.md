# Wonder Why

A quiz app for curious kids: 60 topics, 600 questions, and a fun fact behind every answer.
It is separate from the Duel app in the parent folder and shares no code with it.

## Run it

```sh
cd kids-quiz
npm install
npm run dev
```

To play on a tablet, open the "Network" address that Vite prints, on the same wifi.
Once the page has loaded, it needs no internet. Scores are saved in that browser.

## Add a topic

Drop a file into `src/data/quizzes/<subject>/`, named `<number>-<topic-id>.ts`, such as
`science/61-magnets.ts`. It appears in the app by itself. The number sets its place in the list.

```ts
import type { QuizFile } from '../../types'

export default {
  title: 'Magnets',
  emoji: '🧲',
  blurb: 'One short line for the topic card.',
  questions: [
    {
      q: 'The question?',
      hint: 'A nudge that does not give it away.',
      answer: { text: 'Right answer', why: 'Why it is right.', fact: 'A true, memorable extra.' },
      decoys: [
        { text: 'Wrong but plausible', why: 'Why it is wrong.', fact: '...' },
        { text: 'Wrong but plausible', why: 'Why it is wrong.', fact: '...' },
        { text: 'Wrong but plausible', why: 'Why it is wrong.', fact: '...' },
      ],
    },
    // 10 questions in total
  ],
} satisfies QuizFile
```

The app shuffles the answers and adds "Correct!", "Not quite!" and "Fun fact:" itself.

Subjects are `geography`, `engineering`, `everyday`, `science`, `nature`, `body`, `arts` and `history`.

`npm run check` tests every file: 10 questions, 4 different options each, no repeated questions,
option sets or facts, and no right answer that stands out by being much longer. `npm run build` runs it too.
