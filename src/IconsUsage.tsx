import { FrameCode } from './FrameCode'
import { iconCategories, iconMeta } from '@liha-ui/icons'
import { IconsPlayground } from './IconsPlayground'
import type { IconsLang } from './IconsTopBar'

const usage = {
  ja: `import { CopyIcon, ArrowUpRightIcon } from '@liha-ui/icons'

<CopyIcon />
<ArrowUpRightIcon size={20} weight="fill" color="#3b6cf6" />
<CopyIcon strokeWidth={2} />  // 線の太さ（既定 1.5）
<CopyIcon title="コピー" />   // 読み上げる名前を付ける`,
  en: `import { CopyIcon, ArrowUpRightIcon } from '@liha-ui/icons'

<CopyIcon />
<ArrowUpRightIcon size={20} weight="fill" color="#3b6cf6" />
<CopyIcon strokeWidth={2} />  // stroke width (default 1.5)
<CopyIcon title="Copy" />     // give it an accessible name`
}

const motionUsage = {
  ja: `import '@liha-ui/icons-motion/styles.css' // アプリで1回だけ
import { ArrowRightIcon, RefreshIcon } from '@liha-ui/icons'
import { AnimatedIcon } from '@liha-ui/icons-motion'

<Button>
  <AnimatedIcon icon={ArrowRightIcon} size={16} /> 次へ
</Button>
<AnimatedIcon icon={RefreshIcon} animate={loading} loop />`,
  en: `import '@liha-ui/icons-motion/styles.css' // once per app
import { ArrowRightIcon, RefreshIcon } from '@liha-ui/icons'
import { AnimatedIcon } from '@liha-ui/icons-motion'

<Button>
  <AnimatedIcon icon={ArrowRightIcon} size={16} /> Next
</Button>
<AnimatedIcon icon={RefreshIcon} animate={loading} loop />`
}

/** アイコンのページの「使い方」のモーダルの中身。/docs/library/icons/usage/ と同じ内容を短くまとめる。 */
export function IconsUsage({ lang = 'ja' }: { lang?: IconsLang }) {
  if (lang === 'en') {
    return (
      <div className="icons-usage">
        <p>
          {iconMeta.length} icons in {iconCategories.length} categories. Each comes in outline and fill and is
          imported as a React component. It works without <code>@liha-ui/react</code>.
        </p>
        <IconsPlayground lang="en" />
        <FrameCode code={usage.en} filename="Usage.tsx" language="tsx" />
        <ul>
          <li>
            <code>size</code> sets width and height (default 24), <code>weight</code> is <code>'outline'</code>{' '}
            (default) or <code>'fill'</code>, and <code>color</code> defaults to <code>currentColor</code>.
          </li>
          <li>
            Icons are decorative and hidden from screen readers by default. Pass <code>title</code> or{' '}
            <code>aria-label</code> to make it a named image.
          </li>
          <li>
            Names, categories and search terms of every icon are available from <code>iconMeta</code>.
          </li>
        </ul>

        <h3>Motion</h3>
        <p>
          Add <code>@liha-ui/icons-motion</code> for a small movement on hover. Nothing moves when the OS “reduce
          motion” setting is on.
        </p>
        <FrameCode code="pnpm add @liha-ui/icons-motion" filename="Terminal" language="sh" />
        <FrameCode code={motionUsage.en} filename="Motion.tsx" language="tsx" />
      </div>
    )
  }
  return (
    <div className="icons-usage">
      <p>
        {iconMeta.length}個のアイコンを、{iconCategories.length}
        の分類に分けています。どれにも線（outline）と塗り（fill）があり、React の部品として読み込みます。
        <code>@liha-ui/react</code> が無くても使えます。
      </p>
      <IconsPlayground lang="ja" />
      <FrameCode code={usage.ja} filename="Usage.tsx" language="tsx" />
      <ul>
        <li>
          <code>size</code> は幅と高さ（既定 24）、<code>weight</code> は <code>'outline'</code>（既定）か{' '}
          <code>'fill'</code>、<code>color</code> は既定で <code>currentColor</code> です。
        </li>
        <li>
          既定は飾りとして読み上げから外します。<code>title</code> か <code>aria-label</code>{' '}
          を渡すと名前のある画像になります。
        </li>
        <li>
          全アイコンの名前・分類・検索語は <code>iconMeta</code> で取り出せます。
        </li>
      </ul>

      <h3>動き</h3>
      <p>
        重ねたときに小さく動かすには <code>@liha-ui/icons-motion</code> を足します。OS
        の「視差効果を減らす」が有効なときは動きません。
      </p>
      <FrameCode code="pnpm add @liha-ui/icons-motion" filename="Terminal" language="sh" />
      <FrameCode code={motionUsage.ja} filename="Motion.tsx" language="tsx" />
    </div>
  )
}
