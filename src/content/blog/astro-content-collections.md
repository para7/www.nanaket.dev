---
title: "Astro Content Collectionsの使い方"
description: "Astro 5の新しいContent Layer機能を使って、効率的にブログコンテンツを管理する方法を紹介します。"
pubDate: 2025-12-02
tags: ["astro", "web-development"]
category: "tech"
draft: false
---

Astro 5で導入された新しいContent Layer機能により、コンテンツ管理がより効率的になりました。

## Content Collectionsとは

Content Collectionsは、Astroでマークダウンやその他のコンテンツファイルを型安全に管理するための機能です。Astro 5では、以下の改善が行われました：

- **5倍高速なビルド** - 最適化されたローダーによる高速化
- **25-50%のメモリ削減** - より効率的なメモリ使用
- **柔軟なローダー** - globパターンによる柔軟なファイル読み込み

## 基本的な設定

`src/content/config.ts`で、コレクションを定義します：

\`\`\`typescript
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date(),
		tags: z.array(z.string()).default([]),
	}),
});

export const collections = { blog };
\`\`\`

## 記事の作成

フロントマターを含むマークダウンファイルを作成するだけです：

\`\`\`markdown
---
title: "記事タイトル"
description: "記事の説明"
pubDate: 2025-12-02
tags: ["astro", "web"]
---

記事の本文...
\`\`\`

## まとめ

Astro Content Collectionsは、静的サイトのコンテンツ管理を簡単かつ型安全にしてくれる強力な機能です。
