# www.nanaket.dev

個人ブログ/ポートフォリオサイト。ミニマルで軽量なデザインを志向する。

## 技術スタック

| レイヤー       | 技術                                            |
| -------------- | ----------------------------------------------- |
| フレームワーク | Astro 5                                         |
| デプロイ先     | Cloudflare Workers (`@astrojs/cloudflare`)      |
| パッケージ管理 | pnpm (mise でバージョン固定: Node 24, pnpm 10)  |
| CSS            | バニラ CSS (カスタムプロパティによるテーマ管理) |
| コンテンツ     | Astro Content Collections (Markdown)            |
| フォーマッタ   | Prettier (`prettier-plugin-astro`)              |
| TypeScript     | strict モード (`astro/tsconfigs/strict`)        |

## よく使うコマンド

```bash
pnpm dev          # 開発サーバー起動 (localhost:4321)
pnpm build        # プロダクションビルド
pnpm preview      # Cloudflare Workers ローカルプレビュー
pnpm fullcheck    # 実装の検証
```

## ディレクトリ構成

```
src/
├── assets/        # SVG等の静的アセット
├── components/    # Astro コンポーネント
├── content/
│   ├── config.ts  # コレクション定義 (Zod スキーマ)
│   └── blog/      # ブログ記事 (Markdown)
├── layouts/       # レイアウト (Layout.astro, BlogPostLayout.astro)
├── pages/         # ファイルベースルーティング
├── styles/        # theme.css (変数), global.css (リセット/ベース)
└── utils/         # ユーティリティ関数
```

## コンテンツ規約

- ブログ記事のファイル名: `YYYYMMDD-slug.md`
- 記事の言語: 日本語
- frontmatter 必須フィールド: `title`, `description`, `pubDate`
- ドラフト記事は `draft: true` で非公開にする

## 方針

- シンプルさ・保守性を最優先にする
- 外部ライブラリの追加は最小限に抑える
- デザインはミニマルなダークテーマを維持する
- コミットメッセージは日本語・自由形式で書く
- デプロイは手動 (`pnpm deploy`)

## 作業ガイド

- コード編集後は `pnpm fullcheck` を実行してコードの品質を確認すること
