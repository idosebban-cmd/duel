export interface Option {
  /** What the child sees on the answer card. */
  text: string
  /** Why it is right or wrong. The app adds "Correct!" / "Not quite!" itself. */
  why: string
  /** A true, memorable extra. The app adds the "Fun fact:" label itself. */
  fact: string
}

export interface Question {
  q: string
  hint: string
  answer: Option
  /** Exactly three wrong-but-plausible options. The app shuffles all four. */
  decoys: [Option, Option, Option]
}

/** What a topic file in src/data/quizzes/<discipline>/ exports by default. */
export interface QuizFile {
  title: string
  emoji: string
  blurb: string
  questions: Question[]
}

export interface Topic extends QuizFile {
  id: string
  disciplineId: DisciplineId
}

export type DisciplineId =
  | 'geography'
  | 'engineering'
  | 'everyday'
  | 'science'
  | 'nature'
  | 'body'
  | 'arts'
  | 'history'

export interface Discipline {
  id: DisciplineId
  label: string
  emoji: string
  /** Dark enough for white text. */
  color: string
  tint: string
}
