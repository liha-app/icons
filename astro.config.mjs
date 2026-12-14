import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import sitemap from '@astrojs/sitemap'

export default defineConfig({
  site: 'https://icons.liha.dev',
  trailingSlash: 'always',
  integrations: [
    react(),
    sitemap({
      filter: (page) => !page.includes('/og/'),
      i18n: { defaultLocale: 'ja', locales: { ja: 'ja-JP', en: 'en-US' } }
    })
  ],
  // 部品の中で CSS を読み込むので、書き出しのときも束ねる
  vite: { ssr: { noExternal: [/^@liha-ui\//] } }
})
