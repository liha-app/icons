import css from '@shikijs/langs/css'
import tsx from '@shikijs/langs/tsx'
import githubDark from '@shikijs/themes/github-dark'
import githubLight from '@shikijs/themes/github-light'
import type { Highlighter } from '@liha-ui/react'
import { createHighlighterCore } from 'shiki/core'
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript'

// 操作例とテンプレートのコードは TSX と CSS だけを表示する。全言語/WASM bundle を読み込まず、
// highlighter はページ内のすべての snippet で共有する。
const highlighterPromise = createHighlighterCore({
  langs: [tsx, css],
  themes: [githubLight, githubDark],
  engine: createJavaScriptRegexEngine()
})

/** CodeBlock の `highlighter` に渡す Shiki の色付け。ライトとダークの色を語ごとに渡す。 */
export async function loadShikiHighlighter(): Promise<Highlighter> {
  const highlighter = await highlighterPromise
  return (code, language) =>
    highlighter
      .codeToTokensWithThemes(code, {
        lang: language === 'css' ? 'css' : 'tsx',
        themes: { light: 'github-light', dark: 'github-dark' }
      })
      .map((line) =>
        line.map((token) => ({
          text: token.content,
          color: token.variants.light?.color,
          darkColor: token.variants.dark?.color
        }))
      )
}
