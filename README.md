# Liha Icons

https://icons.liha.dev のサイト。`@liha-ui/icons` の一覧・検索・コピーと使い方。

Astro で作り、日本語（/）と英語（/en/）を HTML として書き出す。部品は npm の `@liha-ui/react`・`@liha-ui/icons`・`@liha-ui/icons-motion` を使う。

```sh
pnpm install
pnpm dev
pnpm build
```

- OG 画像（`public/og/ja.png`・`en.png`）と `apple-touch-icon.png` は、`pnpm build` のあと `pnpm og` で作り直す（下書きは `/og/ja/`・`/og/en/` のページ）。
- Cloudflare Pages（Liha アカウントの `liha-icons`）に置いている。公開は `CLOUDFLARE_ACCOUNT_ID=<Liha のアカウントID> pnpm deploy:site`（wrangler にログイン済みであること）。
