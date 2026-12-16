import { publishedPosts } from './posts';
import { homeItems } from './homeItems';

// 혼수 가전·가구 글에 들어 있는 모든 상품을 품목별로 모아요
export async function homeProductsByItem() {
  const posts = (await publishedPosts()).filter((p) => p.data.category === 'home');
  const all = posts.flatMap((post) => post.data.products.map((p, i) => ({ postId: post.id, i, p })));
  return homeItems.map((item) => ({ item, products: all.filter(({ p }) => p.kind && item.kinds.includes(p.kind)) }));
}
