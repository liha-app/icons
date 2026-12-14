/** IconGallery に出す文。既定は日本語。`messages` に渡すと置き換わる。 */
export interface IconGalleryMessages {
  title: string
  /** 詳細に検索の言葉（tags）を並べるか。言葉が画面の言語と違うときは出さない。 */
  showTags: boolean
  features: [string, string, string]
  weights: { outline: string; fill: string }
  searchRegion: string
  weightLabel: string
  searchPlaceholder: (count: number) => string
  searchLabel: string
  sizeValue: (value: number) => string
  color: string
  motionStop: string
  motionPlay: string
  reset: string
  list: string
  noMatch: (query: string) => string
  count: (count: number) => string
  since: (version: string) => string
  closeDetail: string
  copied: string
  copySvg: string
  svgMore: string
  saveSvg: string
  copyDataUrl: string
  copyJsx: string
  jsxMore: string
  copyJsxImport: string
  packageManager: string
  copyCommand: string
  usage: string
  close: string
  browse: string
}

export const iconGalleryJa: IconGalleryMessages = {
  showTags: true,
  title: 'Liha Icons はシンプルな形と程よい丸みでどんな場面でも活用できます',
  features: ['24pxの方眼に合わせた線', '拡大してもにじまない', '線と塗りの2種類'],
  weights: { outline: '線', fill: '塗り' },
  searchRegion: 'アイコンを探して表示を調整する',
  weightLabel: '線か塗りか',
  searchPlaceholder: (count) => `${count}個のアイコンを検索`,
  searchLabel: 'アイコンを検索',
  sizeValue: (value) => `${value}ピクセル`,
  color: '色',
  motionStop: 'アニメーションを止める',
  motionPlay: 'アニメーションを再生する',
  reset: 'はじめの表示に戻す',
  list: 'アイコンの一覧',
  noMatch: (query) => `「${query}」に一致するアイコンはありません。`,
  count: (count) => `${count}個`,
  since: (version) => `v${version} で追加`,
  closeDetail: '詳細を閉じる',
  copied: 'コピーしました',
  copySvg: 'SVGをコピー',
  svgMore: 'SVGのほかの書き出し方',
  saveSvg: 'SVGファイルを保存',
  copyDataUrl: 'データURLをコピー',
  copyJsx: 'JSXをコピー',
  jsxMore: 'JSXのほかの書き出し方',
  copyJsxImport: 'import 文ごとコピー',
  packageManager: 'パッケージマネージャー',
  copyCommand: 'コマンドをコピー',
  usage: '使い方',
  close: '閉じる',
  browse: 'アイコンを見る'
}

export const iconGalleryEn: IconGalleryMessages = {
  showTags: false,
  title: 'Liha Icons pair simple shapes with gentle curves that fit in anywhere',
  features: ['Strokes on a 24px grid', 'Crisp at any size', 'Outline and fill'],
  weights: { outline: 'Outline', fill: 'Fill' },
  searchRegion: 'Find icons and adjust the preview',
  weightLabel: 'Outline or fill',
  searchPlaceholder: (count) => `Search ${count} icons`,
  searchLabel: 'Search icons',
  sizeValue: (value) => `${value} pixels`,
  color: 'Color',
  motionStop: 'Stop animation',
  motionPlay: 'Play animation',
  reset: 'Reset to defaults',
  list: 'Icons',
  noMatch: (query) => `No icons match “${query}”.`,
  count: (count) => `${count}`,
  since: (version) => `Added in v${version}`,
  closeDetail: 'Close details',
  copied: 'Copied',
  copySvg: 'Copy SVG',
  svgMore: 'More SVG options',
  saveSvg: 'Download SVG',
  copyDataUrl: 'Copy data URL',
  copyJsx: 'Copy JSX',
  jsxMore: 'More JSX options',
  copyJsxImport: 'Copy with import',
  packageManager: 'Package manager',
  copyCommand: 'Copy command',
  usage: 'Get started',
  close: 'Close',
  browse: 'Browse icons'
}
