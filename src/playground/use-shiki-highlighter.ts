import { useEffect, useState } from 'react'
import type { Highlighter } from '@liha-ui/react'

/** Shiki を読み込めたら色付けを返す。読み込むまで（読めないときも）CodeBlock の既定の色付けで見せる。 */
export function useShikiHighlighter() {
  const [highlighter, setHighlighter] = useState<Highlighter>()
  useEffect(() => {
    let active = true
    void import('./shiki-tsx')
      .then(({ loadShikiHighlighter }) => loadShikiHighlighter())
      .then((next) => {
        if (active) setHighlighter(() => next)
      })
      .catch(() => undefined)
    return () => {
      active = false
    }
  }, [])
  return highlighter
}
