import { publishedPosts } from './posts';
import { homeItems } from './homeItems';

// 혼수 가전·가구 글에 들어 있는 모든 상품을 품목별로 모아요.
// 가성비 순서: 가격이 낮은 상품이 위로 오고, 가격이 없는 상품은 맨 아래에 둬요
export async function homeProductsByItem() {
  const posts = (await publishedPosts()).filter((p) => p.data.category === 'home');
  const all = posts.flatMap((post) => post.data.products.map((p, i) => ({ postId: post.id, i, p })));
  const price = (x: { p: any }) => (typeof x.p.price === 'number' && x.p.price > 0 ? x.p.price : Infinity);
  return homeItems.map((item) => ({
    item,
    products: all.filter(({ p }) => p.kind && item.kinds.includes(p.kind)).sort((a, b) => price(a) - price(b)),
  }));
}
