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

// 혼수 목록: 가전·가구 상품 slug 목록 (여러 개 담을 수 있어요)
const HOME_KEY = 'lifenote-home-cart-v2';
export function readHome(): string[] {
  try { const v = JSON.parse(localStorage.getItem(HOME_KEY) || '[]'); return Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []; } catch { return []; }
}
export function writeHome(list: string[]) {
  try { localStorage.setItem(HOME_KEY, JSON.stringify(list)); } catch { /* 저장이 막힌 브라우저 */ }
  window.dispatchEvent(new Event('lifenote-cart'));
}

// 신혼여행: 여행지는 하나만, 숙소는 여러 개 담을 수 있어요
export type Trip = { dest?: string; stays: string[] };
const TRIP_KEY = 'lifenote-trip-cart';
export function readTrip(): Trip {
  try {
    const v = JSON.parse(localStorage.getItem(TRIP_KEY) || '{}');
    return { dest: typeof v.dest === 'string' ? v.dest : undefined, stays: Array.isArray(v.stays) ? v.stays.filter((x: unknown) => typeof x === 'string') : [] };
  } catch { return { stays: [] }; }
}
export function writeTrip(t: Trip) {
  try { localStorage.setItem(TRIP_KEY, JSON.stringify(t)); } catch { /* 저장이 막힌 브라우저 */ }
  window.dispatchEvent(new Event('lifenote-cart'));
}
