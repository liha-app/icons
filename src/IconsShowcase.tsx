import type { CSSProperties } from 'react'
import {
  BellIcon,
  CheckCircleIcon,
  CodeBlockIcon,
  HeartIcon,
  HomeIcon,
  ImageIcon,
  LinkIcon,
  ListBulletsIcon,
  MailUnreadIcon,
  MusicNoteIcon,
  PaperclipIcon,
  PlayIcon,
  SearchIcon,
  SkipBackIcon,
  SkipForwardIcon,
  SparklesIcon,
  StarIcon,
  TextBoldIcon,
  TextItalicIcon,
  TextUnderlineIcon,
  UserIcon
} from '@liha-ui/icons'
import type { IconsLang } from './IconsTopBar'

const copy = {
  ja: {
    label: 'Liha Icons を使った画面の例',
    inbox: '受信箱',
    mails: [
      ['デザインの確認', '明日の10時からでどうですか'],
      ['請求書（12月分）', 'PDFを添付しました'],
      ['週の振り返り', 'よかったことを3つ']
    ],
    saved: '保存しました',
    song: '朝のさんぽ',
    artist: 'Liha Radio',
    ai: '文章を整える'
  },
  en: {
    label: 'Example screens built with Liha Icons',
    inbox: 'Inbox',
    mails: [
      ['Design review', 'Does 10am tomorrow work?'],
      ['Invoice (December)', 'PDF attached'],
      ['Weekly recap', 'Three things that went well']
    ],
    saved: 'Saved',
    song: 'Morning Walk',
    artist: 'Liha Radio',
    ai: 'Polish writing'
  }
} as const

const enter = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` })

/** 題の横の絵。Liha Icons を実際の画面（メール・エディター・音楽・通知）に置いた例を重ねて見せる。 */
export function IconsShowcase({ lang }: { lang: IconsLang }) {
  const t = copy[lang]
  return (
    <div className="icons-showcase" role="img" aria-label={t.label}>
      {/* エディターの道具の帯 */}
      <div className="icons-showcase-card icons-showcase-editor" style={enter(80)} aria-hidden="true">
        <div className="icons-showcase-toolbar">
          <span className="is-on">
            <TextBoldIcon size={18} />
          </span>
          <span>
            <TextItalicIcon size={18} />
          </span>
          <span>
            <TextUnderlineIcon size={18} />
          </span>
          <i />
          <span>
            <ListBulletsIcon size={18} />
          </span>
          <span>
            <LinkIcon size={18} />
          </span>
          <span>
            <ImageIcon size={18} />
          </span>
          <span>
            <CodeBlockIcon size={18} />
          </span>
        </div>
        <div className="icons-showcase-lines">
          <b style={{ inlineSize: '72%' }} />
          <b style={{ inlineSize: '94%' }} />
          <b style={{ inlineSize: '58%' }} />
        </div>
        <span className="icons-showcase-ai">
          <SparklesIcon size={16} weight="fill" />
          {t.ai}
        </span>
      </div>

      {/* メールの一覧と下のタブ */}
      <div className="icons-showcase-card icons-showcase-phone" style={enter(200)} aria-hidden="true">
        <div className="icons-showcase-phone-head">
          <strong>{t.inbox}</strong>
          <SearchIcon size={18} />
        </div>
        <ul>
          {t.mails.map(([title, body], i) => (
            <li key={title}>
              <span className="icons-showcase-avatar">
                {i === 0 ? <MailUnreadIcon size={18} /> : i === 1 ? <PaperclipIcon size={18} /> : <StarIcon size={18} />}
              </span>
              <span className="icons-showcase-mail">
                <strong>{title}</strong>
                <small>{body}</small>
              </span>
              {i === 0 && <StarIcon size={16} weight="fill" className="icons-showcase-star" />}
            </li>
          ))}
        </ul>
        <div className="icons-showcase-tabs">
          <span className="is-on">
            <HomeIcon size={20} weight="fill" />
          </span>
          <span>
            <SearchIcon size={20} />
          </span>
          <span>
            <BellIcon size={20} />
          </span>
          <span>
            <UserIcon size={20} />
          </span>
        </div>
      </div>

      {/* 音楽 */}
      <div className="icons-showcase-card icons-showcase-player" style={enter(320)} aria-hidden="true">
        <span className="icons-showcase-cover">
          <MusicNoteIcon size={22} />
        </span>
        <span className="icons-showcase-song">
          <strong>{t.song}</strong>
          <small>{t.artist}</small>
          <span className="icons-showcase-progress">
            <b />
          </span>
        </span>
        <span className="icons-showcase-controls">
          <SkipBackIcon size={18} />
          <span className="icons-showcase-play">
            <PlayIcon size={18} weight="fill" />
          </span>
          <SkipForwardIcon size={18} />
        </span>
        <HeartIcon size={18} weight="fill" className="icons-showcase-heart" />
      </div>

      {/* 通知 */}
      <div className="icons-showcase-card icons-showcase-toast" style={enter(440)} aria-hidden="true">
        <CheckCircleIcon size={20} weight="fill" />
        {t.saved}
      </div>
    </div>
  )
}
