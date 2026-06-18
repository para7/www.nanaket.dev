---
paths:
  - 'src/content/blog/**/*.md'
---

# ブログ記事規約

## ファイル命名

- 形式: `YYYYMMDD-slug.md`
- slug は英数字とハイフンで構成する (例: `20251219-welcome.md`)
- ファイル名がそのまま URL のパスになる (`/blog/20251219-welcome`)

## Frontmatter

```yaml
---
title: 記事タイトル
description: 記事の概要
pubDate: 2025-12-19
updatedDate: 2025-12-20 # 任意: 更新日
tags: [astro, cloudflare] # 任意: タグ (配列)
category: tech # 任意: カテゴリ
draft: false # 任意: true で非公開
image: /path/to/image.png # 任意: アイキャッチ画像
---
```

### 必須フィールド

| フィールド    | 型     | 説明                          |
| ------------- | ------ | ----------------------------- |
| `title`       | string | 記事タイトル                  |
| `description` | string | 記事の概要 (meta description) |
| `pubDate`     | date   | 公開日 (YYYY-MM-DD)           |

### 任意フィールド

| フィールド    | 型       | デフォルト | 説明                 |
| ------------- | -------- | ---------- | -------------------- |
| `updatedDate` | date     | —          | 更新日               |
| `tags`        | string[] | `[]`       | タグ                 |
| `category`    | string   | —          | カテゴリ             |
| `draft`       | boolean  | `false`    | 下書きフラグ         |
| `image`       | string   | —          | アイキャッチ画像パス |

## 本文

- 言語: 日本語
- 見出しは h2 (`##`) から始める (h1 はタイトルとして自動表示される)
- 目次は h2, h3 から自動生成される
- コードブロックには言語を指定する
