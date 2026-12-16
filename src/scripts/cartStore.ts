// 예상 비용 장바구니 (이 기기 브라우저에만 저장돼요). 항목(cat)마다 하나씩만 담겨요.
export type Cart = Record<string, { key: string; name: string }>;
const KEY = 'lifenote-cost-cart';
export function readCart(): Cart {
  try { return JSON.parse(localStorage.getItem(KEY) || '{}') as Cart; } catch { return {}; }
}
export function writeCart(cart: Cart) {
  try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch { /* 저장이 막힌 브라우저 */ }
  window.dispatchEvent(new Event('lifenote-cart'));
}
