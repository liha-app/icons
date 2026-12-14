import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import {
  Badge,
  Button,
  ColorInput,
  CopyButton,
  Dialog,
  Heading,
  IconButton,
  SearchInput,
  SegmentedControl,
  Select,
  Slider,
  SplitButton,
  Tag,
  Text,
  Toggle,
  Tooltip
} from '@liha-ui/react'
import {
  ArrowElbowRightIcon,
  BezierCurveIcon,
  BookOpenIcon,
  CheckIcon,
  ArrowDownIcon,
  ChevronRightIcon,
  CloseIcon,
  CodeIcon,
  CopyIcon,
  GridIcon,
  LayersIcon,
  PencilIcon,
  PlayIcon,
  UndoIcon
} from '@liha-ui/icons'
import type { IconComponent, IconWeight } from '@liha-ui/icons'
import { AnimatedIcon } from '@liha-ui/icons-motion'
import '@liha-ui/icons-motion/styles.css'
import './icon-gallery.css'
import { iconGalleryJa, type IconGalleryMessages } from './messages'
import { addCommand, PackageManagerLogo, packageManagers, type PackageManager } from './package-manager-logo'

export interface GalleryIcon {
  /** 名前（kebab-case）。検索と詳細の見出し、JSX の部品名（PascalCase ＋ Icon）に使う。 */
  name: string
  icon: IconComponent
  /** GalleryCategory の id。 */
  category: string
  /** 検索で一致させる別の言葉。詳細にも並べる。 */
  tags: string[]
  /** 追加した版。詳細の札に出す。 */
  since: string
}

export interface GalleryCategory {
  id: string
  label: string
}

export interface IconGalleryProps {
  icons: GalleryIcon[]
  /** 分類の選択肢とまとまりの並び。 */
  categories: GalleryCategory[]
  /** 題の上の小さな知らせ。省くと出さない。 */
  news?: { label: string; text: string; href: string }
  /** 題の横の絵。省くとアイコンの札の絵 */
  art?: ReactNode
  /** 題の下に出す導入の案内。省くと特長を並べる。 */
  install?: {
    /** 入れるパッケージの名前 */
    name: string
    /** 「使い方」のモーダルの中身 */
    usage: ReactNode
    /** 下に並べるリンク（GitHub・リクエストなど） */
    links?: { label: string; href: string }[]
  }
  /** 「JSXをコピー」で書く import 元。既定は `@liha-ui/icons`。 */
  packageName?: string
  /** 題の面のいちばん上に置く帯（ロゴ・切り替えなど）。 */
  bar?: ReactNode
  /** 画面の文。既定は日本語（iconGalleryJa）。 */
  messages?: IconGalleryMessages
  /**
   * 置き方。`page`（既定）は題の面つきの1画面、`embedded` は題を省いて文書のページの中に置く。
   */
  layout?: 'page' | 'embedded'
}

type Copied = 'svg' | 'svg-url' | 'jsx' | 'jsx-import'

const weights: IconWeight[] = ['outline', 'fill']

// 動きは既定で止めておく（一覧が落ち着いて見え、試したい人だけが帯の再生ボタンで点ける）
const DEFAULTS = {
  weight: 'outline' as IconWeight,
  size: 32,
  color: null as string | null,
  motion: false
}
const MOTION_PACKAGE = '@liha-ui/icons-motion'
const SIZE_MIN = 16
const SIZE_MAX = 64

/** `copy-simple` → `CopySimpleIcon`。 */
const componentName = (name: string) =>
  name
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('') + 'Icon'

/** 計算済みの色（rgb() か color(srgb …)）を #rrggbb にする。 */
function toHex(computed: string) {
  const numbers = computed.match(/[\d.]+/g)?.map(Number) ?? []
  const scale = computed.startsWith('color(') ? 255 : 1
  const [r = 0, g = 0, b = 0] = numbers.slice(0, 3).map((n) => Math.round(n * scale))
  return '#' + [r, g, b].map((n) => n.toString(16).padStart(2, '0')).join('')
}

/**
 * 色を選んでいないときにアイコンが使う、テーマの文字の色。
 * 色の欄に出すため、ライト・ダークの切り替えに合わせて読み直す。
 */
function useThemeInk() {
  const ref = useRef<HTMLSpanElement>(null)
  const [ink, setInk] = useState('#1b1a1c')
  useEffect(() => {
    const read = () => {
      if (ref.current) setInk(toHex(getComputedStyle(ref.current).color))
    }
    read()
    const observer = new MutationObserver(read)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'data-theme', 'style']
    })
    const media = matchMedia('(prefers-color-scheme: dark)')
    media.addEventListener('change', read)
    return () => {
      observer.disconnect()
      media.removeEventListener('change', read)
    }
  }, [])
  return { ref, ink }
}

/** 共有リンク（?icon=&weight=&size=&color=）から始めの表示を読む。 */
function readParams() {
  const params = new URLSearchParams(typeof location === 'undefined' ? '' : location.search)
  const weight = params.get('weight') as IconWeight | null
  const size = Number(params.get('size'))
  const color = params.get('color')
  return {
    icon: params.get('icon'),
    weight: weight && weights.includes(weight) ? weight : DEFAULTS.weight,
    size: size >= SIZE_MIN && size <= SIZE_MAX ? size : DEFAULTS.size,
    color: color && /^#[0-9a-f]{6}$/i.test(color) ? color : DEFAULTS.color
  }
}

/** 題の右の飾り。傾けたアイコンの札を3枚重ね、まわりに小さな十字を散らす。 */
function HeroArt() {
  return (
    <svg className="icon-gallery-art" viewBox="0 0 280 220" aria-hidden="true">
      <g className="grid">
        {Array.from({ length: 7 }, (_, i) => (
          <line key={'v' + i} x1={40 + i * 32} y1={12} x2={40 + i * 32} y2={208} />
        ))}
        {Array.from({ length: 7 }, (_, i) => (
          <line key={'h' + i} x1={24} y1={14 + i * 32} x2={256} y2={14 + i * 32} />
        ))}
      </g>
      <g transform="rotate(10 196 84)">
        <rect className="tile tint" x={150} y={38} width={92} height={92} rx={22} />
        <path
          className="ink"
          d="M196 102 c-14 -10 -22 -18 -22 -27 a11 11 0 0 1 22 -3 a11 11 0 0 1 22 3 c0 9 -8 17 -22 27 z"
        />
      </g>
      <g transform="rotate(-8 92 128)">
        <rect className="tile" x={40} y={76} width={104} height={104} rx={26} />
        <path
          className="ink"
          d="M92 104 l8 17 18 2 -13 12 4 18 -17 -9 -17 9 4 -18 -13 -12 18 -2 z"
        />
      </g>
      <g transform="rotate(6 200 170)">
        <rect className="tile" x={170} y={142} width={58} height={58} rx={16} />
        <path className="ink" d="M186 171 l9 9 17 -18" />
      </g>
      <g className="spark">
        <path d="M36 44 v14 M29 51 h14" />
        <path d="M250 28 v10 M245 33 h10" />
        <path d="M138 26 v8 M134 30 h8" />
      </g>
    </svg>
  )
}

/** アイコンの一覧。題と特長、線と塗り・検索・大きさ・色の帯、アイコンの格子、選んだアイコンの詳細を並べる。 */
export function IconGallery({
  icons,
  categories,
  news,
  install,
  art,
  bar,
  messages: t = iconGalleryJa,
  packageName = '@liha-ui/icons',
  layout = 'page'
}: IconGalleryProps) {
  const titleId = useId()
  const panelTitleId = useId()
  const sizeLabelId = useId()
  const initial = useMemo(readParams, [])
  const { ref: inkRef, ink } = useThemeInk()
  const searchRef = useRef<HTMLInputElement>(null)
  const tileRefs = useRef(new Map<string, HTMLButtonElement>())

  const [query, setQuery] = useState('')
  const [weight, setWeight] = useState<IconWeight>(initial.weight)
  const [size, setSize] = useState(initial.size)
  const [color, setColor] = useState<string | null>(initial.color)
  const [motion, setMotion] = useState(DEFAULTS.motion)
  const [selectedName, setSelectedName] = useState<string | null>(
    icons.some((icon) => icon.name === initial.icon) ? initial.icon : null
  )
  const [copied, setCopied] = useState<Copied | null>(null)
  const [mac, setMac] = useState(false)

  useEffect(() => setMac(/Mac|iPhone|iPad/.test(navigator.userAgent)), [])

  // ⌘K（Ctrl+K）で検索欄へ。下まで送っていても欄を見える所へ戻す
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== 'k' || !(event.metaKey || event.ctrlKey)) return
      event.preventDefault()
      searchRef.current?.focus({ preventScroll: true })
      searchRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(null), 1600)
    return () => clearTimeout(timer)
  }, [copied])

  const shown = useMemo(() => {
    const words = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean)
    return icons.filter((icon) =>
      words.every(
        (word) =>
          icon.name.includes(word) ||
          icon.tags.some((tag) => tag.toLocaleLowerCase().includes(word))
      )
    )
  }, [icons, query])

  // 分類ごとにまとめる。並びは categories の順、空の分類は出さない
  const groups = useMemo(
    () =>
      categories
        .map((category) => ({
          ...category,
          icons: shown.filter((icon) => icon.category === category.id)
        }))
        .filter((group) => group.icons.length > 0),
    [categories, shown]
  )

  const selected = icons.find((icon) => icon.name === selectedName) ?? null
  const isDefault =
    weight === DEFAULTS.weight &&
    size === DEFAULTS.size &&
    color === DEFAULTS.color &&
    motion === DEFAULTS.motion &&
    query === ''

  function reset() {
    setWeight(DEFAULTS.weight)
    setSize(DEFAULTS.size)
    setColor(DEFAULTS.color)
    setMotion(DEFAULTS.motion)
    setQuery('')
  }

  function close() {
    const name = selectedName
    setSelectedName(null)
    if (name) tileRefs.current.get(name)?.focus()
  }

  async function copy(kind: Copied, text: string) {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(kind)
    } catch {
      setCopied(null)
    }
  }

  function svgOf(icon: GalleryIcon) {
    const Glyph = icon.icon
    return renderToStaticMarkup(
      <Glyph size={size} weight={weight} color={color ?? 'currentColor'} />
    )
  }

  function jsxOf(icon: GalleryIcon) {
    const props = [
      `size={${size}}`,
      weight !== DEFAULTS.weight && `weight="${weight}"`,
      color && `color="${color}"`
    ].filter(Boolean)
    // 動きを点けているときは、@liha-ui/icons-motion の AnimatedIcon で包んだ書き方にする
    if (motion) return `<AnimatedIcon icon={${componentName(icon.name)}} ${props.join(' ')} />`
    return `<${componentName(icon.name)} ${props.join(' ')} />`
  }

  function importOf(icon: GalleryIcon) {
    const lines = [`import { ${componentName(icon.name)} } from '${packageName}'`]
    if (motion)
      lines.push(
        `import { AnimatedIcon } from '${MOTION_PACKAGE}'`,
        `import '${MOTION_PACKAGE}/styles.css'`
      )
    return `${lines.join('\n')}\n\n${jsxOf(icon)}`
  }

  function downloadSvg(icon: GalleryIcon) {
    const url = URL.createObjectURL(new Blob([svgOf(icon)], { type: 'image/svg+xml' }))
    const link = document.createElement('a')
    link.href = url
    link.download = `${icon.name}.svg`
    link.click()
    URL.revokeObjectURL(url)
  }

  const categoryLabel = (id: string) => categories.find((item) => item.id === id)?.label ?? id
  const tileSize = Math.max(64, size + 28)
  const svgCopied = copied === 'svg' || copied === 'svg-url'
  const jsxCopied = copied === 'jsx' || copied === 'jsx-import'

  return (
    <div
      className="icon-gallery"
      data-layout={layout}
      data-panel={selected ? 'open' : undefined}
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !selected || event.defaultPrevented) return
        if ((event.target as HTMLElement).closest('input, [role="menu"], [role="listbox"]')) return
        close()
      }}
    >
      <span ref={inkRef} className="icon-gallery-ink" aria-hidden="true" />

      {layout === 'page' && (
        <header className="icon-gallery-hero">
          {bar && <div className="icon-gallery-hero-bar">{bar}</div>}
          <div className="icon-gallery-hero-inner">
            <div className="icon-gallery-hero-text">
              {news && (
                <a className="icon-gallery-news" href={news.href}>
                  <Badge tone="accent" variant="solid" size="sm">
                    {news.label}
                  </Badge>
                  <span>{news.text}</span>
                  <ChevronRightIcon size={12} aria-hidden="true" />
                </a>
              )}
              <Heading level={1} id={titleId} className="icon-gallery-title">
                {t.title}
              </Heading>
              {install ? (
                <InstallBlock
                  install={install}
                  t={t}
                  onBrowse={() => {
                    searchRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                    searchRef.current?.focus({ preventScroll: true })
                  }}
                />
              ) : (
                <ul className="icon-gallery-features">
                  <li>
                    <GridIcon size={20} aria-hidden="true" />
                    {t.features[0]}
                  </li>
                  <li>
                    <BezierCurveIcon size={20} aria-hidden="true" />
                    {t.features[1]}
                  </li>
                  <li>
                    <LayersIcon size={20} aria-hidden="true" />
                    {t.features[2]}
                  </li>
                </ul>
  
              )}
            </div>
            {art ?? <HeroArt />}
          </div>
        </header>
      )}

      <div className="icon-gallery-body">
        <search className="icon-gallery-search" aria-label={t.searchRegion}>
          <Select.Root
            items={weights.map((value) => ({
              value,
              label: t.weights[value],
              icon: <PenGlyph weight={value} />
            }))}
            value={weight}
            onValueChange={(value) => value && setWeight(value as IconWeight)}
            searchable={false}
            variant="soft"
          >
            <Select.Trigger className="icon-gallery-weight" aria-label={t.weightLabel} />
            <Select.Popup />
          </Select.Root>
          <span className="icon-gallery-divider" aria-hidden="true" />
          <SearchInput
            ref={searchRef}
            className="icon-gallery-query"
            value={query}
            onValueChange={setQuery}
            placeholder={t.searchPlaceholder(icons.length)}
            aria-label={t.searchLabel}
            shortcutHint={mac ? '⌘K' : 'Ctrl K'}
          />
          <span className="icon-gallery-divider" aria-hidden="true" />
          <div className="icon-gallery-size">
            <span id={sizeLabelId} className="icon-gallery-size-value">
              {size}px
            </span>
            <Slider
              size="sm"
              min={SIZE_MIN}
              max={SIZE_MAX}
              step={2}
              value={size}
              onValueChange={setSize}
              aria-labelledby={sizeLabelId}
              getAriaValueText={(value) => t.sizeValue(value)}
            />
          </div>

          <div className="icon-gallery-color">
            <ColorInput
              value={color ?? ink}
              onValueChange={(value) => setColor(value.toLowerCase())}
              aria-label={t.color}
            />
          </div>

          <Tooltip content={motion ? t.motionStop : t.motionPlay}>
            <Toggle
              iconOnly
              variant="ghost"
              aria-label={t.motionPlay}
              pressed={motion}
              onPressedChange={setMotion}
            >
              <PlayIcon size={18} weight={motion ? 'fill' : 'outline'} aria-hidden="true" />
            </Toggle>
          </Tooltip>
          <Tooltip content={t.reset}>
            <IconButton
              variant="ghost"
              aria-label={t.reset}
              disabled={isDefault}
              onClick={reset}
            >
              <UndoIcon size={18} aria-hidden="true" />
            </IconButton>
          </Tooltip>
        </search>

        <main
          className="icon-gallery-main"
          aria-labelledby={layout === 'page' ? titleId : undefined}
          aria-label={layout === 'page' ? undefined : t.list}
        >
          {shown.length === 0 ? (
            <div className="icon-gallery-empty">
              <Text tone="muted">{t.noMatch(query)}</Text>
            </div>
          ) : (
            groups.map((group) => {
              const headingId = `${titleId}-${group.id}`
              return (
                <section key={group.id} className="icon-gallery-group" aria-labelledby={headingId}>
                  <h2 id={headingId} className="icon-gallery-group-head">
                    <span className="icon-gallery-group-label">{group.label}</span>
                    <span className="icon-gallery-group-count">{t.count(group.icons.length)}</span>
                  </h2>
                  <ul
                    className="icon-gallery-grid"
                    style={{ ['--icon-gallery-tile' as string]: `${tileSize}px` }}
                  >
                    {group.icons.map((icon) => {
                      const Glyph = icon.icon
                      const active = icon.name === selectedName
                      return (
                        <li key={icon.name}>
                          <Tooltip content={icon.name} delay={400}>
                            <button
                              ref={(el) => {
                                if (el) tileRefs.current.set(icon.name, el)
                                else tileRefs.current.delete(icon.name)
                              }}
                              type="button"
                              className="icon-gallery-tile"
                              aria-label={icon.name}
                              aria-pressed={active}
                              onClick={() => setSelectedName(active ? null : icon.name)}
                            >
                              {motion ? (
                                <AnimatedIcon
                                  icon={Glyph}
                                  size={size}
                                  weight={weight}
                                  color={color ?? undefined}
                                />
                              ) : (
                                <Glyph size={size} weight={weight} color={color ?? undefined} />
                              )}
                            </button>
                          </Tooltip>
                        </li>
                      )
                    })}
                  </ul>
                </section>
              )
            })
          )}
        </main>
      </div>

      {selected && (
        <section key={selected.name} className="icon-gallery-panel" aria-labelledby={panelTitleId}>
          {/* 動きを点けているときは、見本に重ねても動く（liha-motion-trigger） */}
          <div
            className={motion ? 'icon-gallery-preview liha-motion-trigger' : 'icon-gallery-preview'}
            aria-hidden="true"
          >
            {motion ? (
              <AnimatedIcon
                icon={selected.icon}
                size={80}
                weight={weight}
                color={color ?? undefined}
              />
            ) : (
              <selected.icon size={80} weight={weight} color={color ?? undefined} />
            )}
          </div>
          <div className="icon-gallery-detail">
            <div className="icon-gallery-detail-head">
              <h2 id={panelTitleId} className="icon-gallery-name">
                {selected.name}
              </h2>
              <Tooltip content={t.since(selected.since)}>
                <Badge className="icon-gallery-version" variant="outline" size="sm">
                  v{selected.since}
                </Badge>
              </Tooltip>
              <IconButton
                className="icon-gallery-close"
                variant="ghost"
                size="sm"
                aria-label={t.closeDetail}
                onClick={close}
              >
                <CloseIcon size={18} aria-hidden="true" />
              </IconButton>
            </div>
            <div className="icon-gallery-chips">
              <Tag size="sm">{categoryLabel(selected.category)}</Tag>
              {/* 検索で引っかかる言葉。名前のほかにこれで探せる */}
              {t.showTags && selected.tags.map((tag) => (
                <Tag key={tag} size="sm">
                  {tag}
                </Tag>
              ))}
            </div>
            <div className="icon-gallery-actions">
              <SplitButton.Root variant="soft" size="sm">
                <SplitButton.Action
                  icon={svgCopied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
                  onClick={() => copy('svg', svgOf(selected))}
                >
                  {svgCopied ? t.copied : t.copySvg}
                </SplitButton.Action>
                <SplitButton.Trigger aria-label={t.svgMore} />
                <SplitButton.Popup>
                  <SplitButton.Item onSelect={() => downloadSvg(selected)}>
                    {t.saveSvg}
                  </SplitButton.Item>
                  <SplitButton.Item
                    onSelect={() =>
                      copy('svg-url', 'data:image/svg+xml,' + encodeURIComponent(svgOf(selected)))
                    }
                  >
                    {t.copyDataUrl}
                  </SplitButton.Item>
                </SplitButton.Popup>
              </SplitButton.Root>
              <SplitButton.Root variant="soft" size="sm">
                <SplitButton.Action
                  icon={jsxCopied ? <CheckIcon size={16} /> : <CodeIcon size={16} />}
                  onClick={() => copy('jsx', jsxOf(selected))}
                >
                  {jsxCopied ? t.copied : t.copyJsx}
                </SplitButton.Action>
                <SplitButton.Trigger aria-label={t.jsxMore} />
                <SplitButton.Popup>
                  <SplitButton.Item onSelect={() => copy('jsx-import', importOf(selected))}>
                    {t.copyJsxImport}
                  </SplitButton.Item>
                </SplitButton.Popup>
              </SplitButton.Root>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}

/** 線と塗りの選択肢の見本。どちらかが形で分かるよう、同じ鉛筆をその描き方で描く。 */
function PenGlyph({ weight }: { weight: IconWeight }) {
  return <PencilIcon size={18} weight={weight} aria-hidden="true" />
}

/** 導入のコマンド（パッケージマネージャーを切り替える）、使い方へのボタン、関連のリンク。 */
function InstallBlock({
  install,
  t,
  onBrowse
}: {
  install: NonNullable<IconGalleryProps['install']>
  t: IconGalleryMessages
  onBrowse: () => void
}) {
  const [manager, setManager] = useState<PackageManager>('pnpm')
  const command = `${addCommand[manager]} ${install.name}`
  return (
    <div className="icon-gallery-install">
      <div className="icon-gallery-command">
        <SegmentedControl.Root
          size="sm"
          value={manager}
          onValueChange={(value) => setManager(value as PackageManager)}
          aria-label={t.packageManager}
        >
          {packageManagers.map((name) => (
            <SegmentedControl.Item key={name} value={name} aria-label={name}>
              <PackageManagerLogo name={name} />
            </SegmentedControl.Item>
          ))}
        </SegmentedControl.Root>
        <code>{command}</code>
        <CopyButton value={command} iconOnly aria-label={t.copyCommand} size="sm" variant="ghost" />
      </div>
      <div className="icon-gallery-cta">
        <Dialog.Root>
          <Dialog.Trigger size="lg" variant="solid" tone="accent">
            <BookOpenIcon size={24} aria-hidden="true" />
            {t.usage}
          </Dialog.Trigger>
          <Dialog.Popup size="lg" className="icon-gallery-usage">
            <header className="icon-gallery-usage-head">
              <Dialog.Title>{t.usage}</Dialog.Title>
              <Dialog.Close variant="ghost" aria-label={t.close} className="icon-gallery-usage-close">
                <CloseIcon size={18} aria-hidden="true" />
              </Dialog.Close>
            </header>
            <div className="icon-gallery-usage-body">{install.usage}</div>
          </Dialog.Popup>
        </Dialog.Root>
        <Button size="lg" variant="soft" startIcon={<ArrowDownIcon size={24} aria-hidden="true" />} onClick={onBrowse}>
          {t.browse}
        </Button>
      </div>
      {install.links && install.links.length > 0 && (
        <ul className="icon-gallery-links">
          {install.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noreferrer">
                  <ArrowElbowRightIcon size={24} aria-hidden="true" />
                  {link.label}
                </a>
              </li>
          ))}
        </ul>
      )}
    </div>
  )
}
