import { iconCategories, iconMeta } from '@liha-ui/icons'
import type { GalleryCategory, GalleryIcon } from './IconGallery'

/** 見本の分類。LihaIcons（@liha-ui/icons）の分類をそのまま使う。 */
export const galleryCategories: GalleryCategory[] = iconCategories.map(({ id, label }) => ({
  id,
  label
}))

/** 見本のアイコン。LihaIcons の全アイコンを、分類の順に並べる。 */
export const galleryIcons: GalleryIcon[] = iconMeta.map(
  ({ name, component, category, tags, since }) => ({ name, icon: component, category, tags, since })
)
