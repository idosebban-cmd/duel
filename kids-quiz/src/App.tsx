import { useState } from 'react'
import { Home } from './components/Home'
import { Quiz } from './components/Quiz'
import { topicById } from './data/quizzes'
import { MIX_ID, useProgress } from './lib/progress'
import { buildMixRound, buildTopicRound } from './lib/round'
import { useRoute } from './lib/route'

export function App() {
  const route = useRoute()
  const { progress, record } = useProgress()
  const [replay, setReplay] = useState(0)
  const playAgain = () => {
    setReplay((n) => n + 1)
    window.scrollTo(0, 0)
  }

  if (route.screen === 'mix') {
    return (
      <Quiz
        key={`mix-${replay}`}
        title="Surprise Mix"
        emoji="🎲"
        makeRound={buildMixRound}
        onFinish={(score, total) => record(MIX_ID, score, total)}
        onPlayAgain={playAgain}
      />
    )
  }

  const topic = route.screen === 'topic' ? topicById.get(route.topicId) : undefined
  if (route.screen === 'topic' && topic) {
    return (
      <Quiz
        key={`${topic.id}-${route.length}-${replay}`}
        title={topic.title}
        emoji={topic.emoji}
        makeRound={() => buildTopicRound(topic, route.length)}
        onFinish={(score, total) => record(topic.id, score, total)}
        onPlayAgain={playAgain}
      />
    )
  }

  return <Home progress={progress} />
}
