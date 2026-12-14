import { useEffect, useMemo } from 'react'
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

const pathOf = (lang: IconsLang) => (lang === 'en' ? '/en/' : '/')

/**
 * 言語はページごと（日本語は /、英語は /en/）。題や説明もページごとに違うので、切り替えはページを移る。
 * 前に選んだ言語（localStorage）や古い ?lang=en で来たときも、その言語のページへ移る。
 */
function useLang(lang: IconsLang) {
  const go = (next: IconsLang, remember: boolean) => {
    if (remember) {
      try {
        localStorage.setItem(LANG_KEY, next)
      } catch {}
    }
    location.replace(pathOf(next) + location.hash)
  }
  useEffect(() => {
    const fromUrl = new URLSearchParams(location.search).get('lang')
    let stored: string | null = null
    try {
      stored = localStorage.getItem(LANG_KEY)
    } catch {}
    const wanted = fromUrl ?? stored
    if ((wanted === 'en' || wanted === 'ja') && wanted !== lang) go(wanted, false)
    else if (fromUrl) history.replaceState(history.state, '', pathOf(lang))
  }, [])
  return [lang, (next: IconsLang) => next !== lang && go(next, true)] as const
}

/**
 * アイコンのページ。テンプレートの IconGallery を題つきの1枚のページとして置く。
 * 上の帯にロゴと言語・テーマの切り替え、題の下に導入のコマンド、横に使用例を出す。
 */
export function IconCatalog({ initialLang = 'ja' }: { initialLang?: IconsLang }) {
  const [lang, setLang] = useLang(initialLang)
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
