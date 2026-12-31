// Checks every topic file against the content rules. Run with `npm run check`.
import { createServer } from 'vite'

const server = await createServer({ server: { middlewareMode: true, ws: false }, optimizeDeps: { noDiscovery: true }, appType: 'custom', logLevel: 'error' })
const problems = []
const seenQuestions = new Map()
const seenFacts = new Map()
const seenIds = new Set()
let questions = 0
let answerLongest = 0

try {
  const { TOPICS } = await server.ssrLoadModule('/src/data/quizzes/index.ts')
  const { DISCIPLINES } = await server.ssrLoadModule('/src/data/disciplines.ts')
  const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()

  for (const topic of TOPICS) {
    const bad = (where, what) => problems.push(`${topic.id} ${where}: ${what}`)
    if (seenIds.has(topic.id)) bad('', 'another file already uses this topic name')
    seenIds.add(topic.id)
    for (const key of ['title', 'emoji', 'blurb']) if (!topic[key]?.trim()) bad('', `missing ${key}`)
    if (topic.questions.length !== 10) bad('', `has ${topic.questions.length} questions, needs 10`)

    const optionSets = new Set()
    topic.questions.forEach((question, i) => {
      const where = `Q${i + 1}`
      questions++
      const options = [question.answer, ...question.decoys]
      if (options.length !== 4) bad(where, `has ${options.length} options, needs 4`)
      if (!question.q?.trim().endsWith('?')) bad(where, 'question should end with "?"')
      if (!question.hint?.trim()) bad(where, 'missing hint')
      if (norm(question.hint).includes(norm(question.answer.text))) bad(where, 'hint gives the answer away')

      const texts = options.map((o) => norm(o.text))
      if (new Set(texts).size !== options.length) bad(where, 'two options are the same')
      const set = [...texts].sort().join('|')
      if (optionSets.has(set)) bad(where, 'reuses the options of another question')
      optionSets.add(set)

      for (const option of options) {
        for (const key of ['text', 'why', 'fact']) {
          if (!option[key]?.trim()) bad(where, `"${option.text}" is missing ${key}`)
        }
        if (/^(in)?correct\b|^fun fact/i.test(option.why) || /^fun fact/i.test(option.fact)) {
          bad(where, `"${option.text}": the app adds "Correct!" and "Fun fact:" itself`)
        }
        const fact = norm(option.fact)
        if (seenFacts.has(fact)) bad(where, `repeats a fun fact from ${seenFacts.get(fact)}`)
        seenFacts.set(fact, `${topic.id} ${where}`)
      }

      const q = norm(question.q)
      if (seenQuestions.has(q)) bad(where, `same question as ${seenQuestions.get(q)}`)
      seenQuestions.set(q, `${topic.id} ${where}`)

      const longestDecoy = Math.max(...question.decoys.map((d) => d.text.length))
      if (question.answer.text.length > longestDecoy) answerLongest++
      if (question.answer.text.length > longestDecoy * 1.6 + 8) bad(where, 'right answer is much longer than the rest, which gives it away')
    })
  }
  for (const d of DISCIPLINES) {
    if (!TOPICS.some((t) => t.disciplineId === d.id)) problems.push(`${d.id}: no topics`)
  }
  console.log(`${TOPICS.length} topics, ${questions} questions, ${seenFacts.size} fun facts.`)
  console.log(`Right answer is the longest option in ${Math.round((answerLongest / questions) * 100)}% of questions (25% is ideal).`)
} finally {
  await server.close()
}

if (problems.length) {
  console.error(`\n${problems.length} problem(s):\n- ${problems.join('\n- ')}`)
  process.exit(1)
}
console.log('All quiz files look good.')
