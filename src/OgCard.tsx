import { iconMeta } from '@liha-ui/icons'
import { IconsLogo } from './IconsLogo'
import type { IconsLang } from './IconsTopBar'
import './og-card.css'

/** OG 画像に並べるアイコン。分類をまたいで、形の違うものを選ぶ。 */
const picks = [
  'search', 'copy', 'trash', 'bell', 'heart',
  'home', 'gear-round', 'calendar', 'mail', 'image',
  'folder', 'music-note', 'camera', 'lock', 'sparkles',
  'download', 'share', 'bookmark', 'pencil', 'code'
]

const copy = {
  ja: {
    lead: ['シンプルな形と', '程よい丸みのアイコン'],
    note: (count: number) => `${count} 個 · 線と塗り · React`
  },
  en: {
    lead: ['Simple shapes,', 'gentle curves'],
    note: (count: number) => `${count} icons · Outline & Fill · React`
  }
}

/** 1200×630 の OG 画像の中身。scripts/og.mjs が /og/ja/ と /og/en/ を撮って public/og/ に置く。 */
export function OgCard({ lang }: { lang: IconsLang }) {
  const t = copy[lang]
  const byName = new Map<string, (typeof iconMeta)[number]>(iconMeta.map((meta) => [meta.name, meta]))
  const icons = picks.map((name) => byName.get(name)).filter((meta) => meta !== undefined)
  return (
    <div className="og-card">
      <div className="og-card-text">
        <div className="og-card-brand">
          <IconsLogo className="og-card-logo" />
          <span>Liha Icons</span>
        </div>
        <p className="og-card-lead">
          {t.lead[0]}
          <br />
          <em>{t.lead[1]}</em>
        </p>
        <p className="og-card-note">{t.note(iconMeta.length)}</p>
        <p className="og-card-url">icons.liha.dev</p>
      </div>
      <ul className="og-card-grid" aria-hidden="true">
        {icons.map(({ name, component: Icon }, i) => (
          <li key={name} data-fill={i % 7 === 3 || undefined}>
            <Icon size={36} weight={i % 7 === 3 ? 'fill' : 'outline'} />
          </li>
        ))}
      </ul>
    </div>
  )
}
