import { getCollection } from 'astro:content';

// 발행된 글만 최신순으로
export async function publishedPosts() {
  const all = await getCollection('posts', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
