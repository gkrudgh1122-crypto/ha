// 상품 사진: 쿠팡 파트너스 Open API가 준 공식 상품 이미지(prices.json)가 있으면 그걸 쓰고,
// 없으면 글에 적힌 예시 이미지를 써요. 외부 주소는 https 이면서 쿠팡 이미지 서버일 때만 받아들여요.
import prices from './prices.json';
import { url } from './site';

type Live = { price?: number; at?: string; image?: string };
const items = prices.items as Record<string, Live>;

function safeCoupangImage(src?: string) {
  if (!src) return '';
  try {
    const u = new URL(src);
    return u.protocol === 'https:' && /(^|\.)coupangcdn\.com$/.test(u.hostname) ? u.href : '';
  } catch {
    return '';
  }
}

export function productImage(p: { name: string; image?: string; coupang?: string }) {
  const live = p.coupang ? safeCoupangImage(items[p.name]?.image) : '';
  return { src: live || (p.image ? url(p.image) : ''), official: Boolean(live) };
}
