---
paths:
  - "src/**/*.astro"
---

# Astro コンポーネント規約

## 基本方針

- UI フレームワーク (React, Vue 等) は使わない。Astro コンポーネントのみで構成する
- クライアント JS は必要最小限にし、`<script>` タグで直接記述する
- コンポーネントの Props は TypeScript の型で定義する

## ファイル構成

```astro
---
// 1. import
// 2. Props 型定義
// 3. ロジック (データ取得, 変換等)
const { prop } = Astro.props;
---

<!-- テンプレート -->

<style>
  /* スコープドスタイル */
</style>
```

## コンポーネント設計

- レイアウトは `src/layouts/` に配置する
- 再利用可能なUIパーツは `src/components/` に配置する
- ページ固有のロジックは `src/pages/` 内のファイルに閉じる
- コンポーネント名は PascalCase (`BlogCard.astro`)

## Content Collections

- コレクションの取得は `getCollection('blog')` を使う
- ドラフト記事は `!post.data.draft` でフィルタリングする
- 記事の並び順は `pubDate` 降順
- 記事の HTML レンダリングは `render(post)` を使う

## ルーティング

- 動的ルートでは `getStaticPaths()` を定義する
- ページの URL 構造:
  - `/` — ブログ一覧
  - `/blog/[slug]` — 記事詳細
  - `/blog/tag/[tag]` — タグ別一覧
  - `/blog/category/[category]` — カテゴリ別一覧
  - `/about` — プロフィール
  - `/works` — 作品集
