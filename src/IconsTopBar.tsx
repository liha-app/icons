import { useEffect, useState } from 'react'
import { IconButton, SegmentedControl, Tooltip } from '@liha-ui/react'
import { MoonIcon, SunIcon } from '@liha-ui/icons'
import { IconsLogo } from './IconsLogo'

export type IconsLang = 'ja' | 'en'

const THEME_KEY = 'starlight-theme'
const currentTheme = () => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')

/** ドキュメントと同じ保存先（starlight-theme）で配色を切り替える。 */
function useTheme() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  useEffect(() => {
    setTheme(currentTheme())
    const observer = new MutationObserver(() => setTheme(currentTheme()))
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => observer.disconnect()
  }, [])
  const toggle = () => {
    const next = currentTheme() === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    document.documentElement.style.colorScheme = next
    try {
      localStorage.setItem(THEME_KEY, next)
    } catch {}
  }
  return { theme, toggle }
}

const labels = {
  ja: { home: 'Liha Icons のトップへ', language: '言語', dark: 'ダークにする', light: 'ライトにする' },
  en: { home: 'Liha Icons home', language: 'Language', dark: 'Switch to dark', light: 'Switch to light' }
} as const

/** アイコンのページの上の帯。左上にロゴ、その右に言語とテーマの切り替え。 */
export function IconsTopBar({ lang, onLangChange }: { lang: IconsLang; onLangChange: (lang: IconsLang) => void }) {
  const { theme, toggle } = useTheme()
  const t = labels[lang]
  const themeLabel = theme === 'dark' ? t.light : t.dark
  return (
    <nav className="icons-bar">
      <a className="icons-bar-brand" href="/" aria-label={t.home}>
        <IconsLogo className="icon-gallery-logo icons-bar-logo" />
        <span translate="no">Liha Icons</span>
      </a>
      <div className="icons-bar-controls">
        <SegmentedControl.Root
          size="sm"
          value={lang}
          onValueChange={(value) => onLangChange(value as IconsLang)}
          aria-label={t.language}
        >
          <SegmentedControl.Item value="ja" lang="ja">
            日本語
          </SegmentedControl.Item>
          <SegmentedControl.Item value="en" lang="en">
            English
          </SegmentedControl.Item>
        </SegmentedControl.Root>
        <Tooltip content={themeLabel}>
          <IconButton size="sm" variant="ghost" aria-label={themeLabel} onClick={toggle}>
            {theme === 'dark' ? <SunIcon size={18} /> : <MoonIcon size={18} />}
          </IconButton>
        </Tooltip>
      </div>
    </nav>
  )
}
