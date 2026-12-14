import { CodeBlock } from '@liha-ui/react'
import { useShikiHighlighter } from './playground/use-shiki-highlighter'

/** ドキュメントのページに置くコード。操作例と同じ枠（frame）と色付け（Shiki）。 */
export function FrameCode({ code, filename, language }: { code: string; filename: string; language: string }) {
  const highlighter = useShikiHighlighter()
  return (
    <CodeBlock
      variant="frame"
      className="not-content"
      code={code}
      filename={filename}
      language={language}
      highlighter={highlighter}
    />
  )
}
