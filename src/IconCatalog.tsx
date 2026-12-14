import { useEffect, useMemo, useState } from 'react'
import { IconsShowcase } from './IconsShowcase'
import { IconsTopBar, type IconsLang } from './IconsTopBar'
import { IconsUsage } from './IconsUsage'
import { IconGallery } from './gallery/IconGallery'
import { galleryCategories, galleryIcons } from './gallery/icons'
import { iconGalleryEn, iconGalleryJa } from './gallery/messages'

const LANG_KEY = 'liha-icons-lang'

/** 分類の英語の名前。id は @liha-ui/icons の iconCategories と同じ。 */
const categoryEn: Record<string, string> = {
  actions: 'Actions',
  arrows: 'Arrows',
  interface: 'Interface',
  text: 'Text and formatting',
  design: 'Shapes and design',
  files: 'Files and folders',
  communication: 'Mail and chat',
  media: 'Audio and video',
  charts: 'Charts and tables',
  development: 'Development and Git',
  site: 'Websites',
  ai: 'AI',
  scan: 'QR and scanning',
  connection: 'Devices and network',
  people: 'People and security'
}

const links = {
  ja: { request: 'アイコンをリクエスト', title: 'アイコンのリクエスト: ' },
  en: { request: 'Request an icon', title: 'Icon request: ' }
}

/** 言語は ?lang=en、前に選んだもの（localStorage）、日本語の順に決める。 */
function useLang() {
  const [lang, setLang] = useState<IconsLang>('ja')
  useEffect(() => {
    const fromUrl = new URLSearchParams(location.search).get('lang')
    let stored: string | null = null
    try {
      stored = localStorage.getItem(LANG_KEY)
    } catch {}
    const initial = fromUrl ?? stored
    if (initial === 'en' || initial === 'ja') setLang(initial)
  }, [])
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])
  const change = (next: IconsLang) => {
    setLang(next)
    try {
      localStorage.setItem(LANG_KEY, next)
    } catch {}
    const url = new URL(location.href)
    if (next === 'ja') url.searchParams.delete('lang')
    else url.searchParams.set('lang', next)
    history.replaceState(history.state, '', url)
  }
  return [lang, change] as const
}

/**
 * アイコンのページ。テンプレートの IconGallery を題つきの1枚のページとして置く。
 * 上の帯にロゴと言語・テーマの切り替え、題の下に導入のコマンド、横に使用例を出す。
 * アイコンの部品は Astro から props で渡せない（島へは値しか送れない）ので、ここで読み込む。
 */
export function IconCatalog() {
  const [lang, setLang] = useLang()
  const categories = useMemo(
    () =>
      lang === 'en'
        ? galleryCategories.map((category) => ({ ...category, label: categoryEn[category.id] ?? category.label }))
        : galleryCategories,
    [lang]
  )
  return (
    <IconGallery
      icons={galleryIcons}
      categories={categories}
      messages={lang === 'en' ? iconGalleryEn : iconGalleryJa}
      bar={<IconsTopBar lang={lang} onLangChange={setLang} />}
      art={<IconsShowcase lang={lang} />}
      install={{
        name: '@liha-ui/icons',
        usage: <IconsUsage lang={lang} />,
        links: [
          { label: 'GitHub', href: 'https://github.com/liha-app/icons' },
          {
            label: links[lang].request,
            href: `https://github.com/liha-app/icons/issues/new?title=${encodeURIComponent(links[lang].title)}`
          }
        ]
      }}
    />
  )
}
