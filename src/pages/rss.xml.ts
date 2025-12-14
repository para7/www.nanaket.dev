import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
	const posts = await getCollection('blog');

	const publishedPosts = posts
		.filter((post) => !post.data.draft)
		.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());

	return rss({
		title: 'nanaket - Blog',
		description: '技術ブログとポートフォリオ',
		site: context.site ?? 'https://portfolio.nanaket.dev',
		items: publishedPosts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.pubDate,
			link: `/blog/${post.id}/`,
			categories: [
				...(post.data.category ? [post.data.category] : []),
				...post.data.tags,
			],
		})),
		customData: `<language>ja</language>`,
	});
}
