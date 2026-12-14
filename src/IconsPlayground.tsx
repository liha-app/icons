import { useState } from 'react'
import { CodeBlock, ColorInput, FormField, SegmentedControl, Slider } from '@liha-ui/react'
import {
  ArrowUpRightIcon,
  BellIcon,
  CopyIcon,
  HeartIcon,
  SearchIcon,
  TrashIcon,
  type IconWeight
} from '@liha-ui/icons'
import { useShikiHighlighter } from './playground/use-shiki-highlighter'
import './icons-playground.css'

// 色は既定で文字の色（currentColor）。選んだときだけ color を書く
const DEFAULTS = { size: 32, strokeWidth: 1.5, weight: 'outline' as IconWeight, color: null as string | null }
const shown = [CopyIcon, ArrowUpRightIcon, SearchIcon, TrashIcon, BellIcon, HeartIcon]

const labels = {
  ja: { preview: 'アイコンの見本', weight: { outline: '線', fill: '塗り' } },
  en: { preview: 'Icon preview', weight: { outline: 'Outline', fill: 'Fill' } }
}

/** アイコンの props（size・strokeWidth・weight・color）を変えて試す操作例。ドキュメントの操作例と同じ枠（frame）。 */
export function IconsPlayground({ lang = 'ja' }: { lang?: 'ja' | 'en' }) {
  const t = labels[lang]
  const highlighter = useShikiHighlighter()
  const [size, setSize] = useState(DEFAULTS.size)
  const [strokeWidth, setStrokeWidth] = useState(DEFAULTS.strokeWidth)
  const [weight, setWeight] = useState<IconWeight>(DEFAULTS.weight)
  const [color, setColor] = useState<string | null>(DEFAULTS.color)

  // 既定と同じ値は書かない（そのまま貼って使える最小のコードにする）
  const props = [
    size !== 24 && `size={${size}}`,
    weight !== 'outline' && `weight="${weight}"`,
    weight === 'outline' && strokeWidth !== 1.5 && `strokeWidth={${strokeWidth}}`,
    color && `color="${color}"`
  ]
    .filter(Boolean)
    .join(' ')
  const code = `import { CopyIcon, ArrowUpRightIcon } from '@liha-ui/icons'

<CopyIcon${props && ' ' + props} />
<ArrowUpRightIcon${props && ' ' + props} />`

  return (
    <CodeBlock
      variant="frame"
      className="icons-playground not-content"
      code={code}
      filename="Icons.tsx"
      language="tsx"
      highlighter={highlighter}
      defaultControlsOpen
      onReset={() => {
        setSize(DEFAULTS.size)
        setStrokeWidth(DEFAULTS.strokeWidth)
        setWeight(DEFAULTS.weight)
        setColor(DEFAULTS.color)
      }}
      preview={
        <div className="icons-playground-preview" role="img" aria-label={t.preview}>
          {shown.map((Icon, i) => (
            <Icon key={i} size={size} weight={weight} strokeWidth={strokeWidth} color={color ?? 'currentColor'} />
          ))}
        </div>
      }
      controls={
        <>
          <FormField.Root>
            <FormField.Label>size</FormField.Label>
            <div className="icons-playground-slider">
              <Slider size="sm" min={16} max={64} step={2} value={size} onValueChange={setSize} aria-label="size" />
              <output>{size}</output>
            </div>
          </FormField.Root>
          <FormField.Root>
            <FormField.Label>strokeWidth</FormField.Label>
            <div className="icons-playground-slider">
              <Slider
                size="sm"
                min={1}
                max={2.5}
                step={0.25}
                value={strokeWidth}
                onValueChange={setStrokeWidth}
                disabled={weight === 'fill'}
                aria-label="strokeWidth"
              />
              <output>{strokeWidth}</output>
            </div>
          </FormField.Root>
          <FormField.Root>
            <FormField.Label>weight</FormField.Label>
            <SegmentedControl.Root
              size="sm"
              value={weight}
              onValueChange={(value) => setWeight(value as IconWeight)}
              aria-label="weight"
            >
              <SegmentedControl.Item value="outline">{t.weight.outline}</SegmentedControl.Item>
              <SegmentedControl.Item value="fill">{t.weight.fill}</SegmentedControl.Item>
            </SegmentedControl.Root>
          </FormField.Root>
          <FormField.Root>
            <FormField.Label>color</FormField.Label>
            <ColorInput value={color ?? '#1b1a1c'} onValueChange={(value) => setColor(value.toLowerCase())} aria-label="color" />
          </FormField.Root>
        </>
      }
    />
  )
}
