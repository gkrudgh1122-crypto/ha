// 예상 비용 장바구니: 항목마다 업체 하나만 담을 수 있어요 (같은 항목에 다시 담으면 바뀌어요)
import { hallGroups, sdmGroups, suitGroups, ringGroups, hanbokGroups, giftGroups, type Group, type Place } from './directory';

export const cartCats = [
  { id: 'hall', label: '결혼식장', page: 'wedding/hall/' },
  { id: 'studio', label: '스튜디오 촬영', page: 'wedding/sdm/studio/' },
  { id: 'dress', label: '드레스', page: 'wedding/sdm/dress/' },
  { id: 'makeup', label: '메이크업', page: 'wedding/sdm/makeup/' },
  { id: 'snap', label: '스냅 촬영', page: 'wedding/sdm/snap/' },
  { id: 'suit', label: '예복·옷대여', page: 'wedding/suit/' },
  { id: 'ring', label: '웨딩링', page: 'wedding/ring/' },
  { id: 'hanbok', label: '혼주한복', page: 'wedding/hanbok/' },
  { id: 'gift', label: '답례품', page: 'wedding/gift/' },
] as const;
export type CartCat = (typeof cartCats)[number]['id'];

export interface CartItem {
  key: string;        // 예: hall:seoul-gangnam-1
  cat: CartCat;
  name: string;
  sub: string;        // 지역·분류
  group: string;      // 그룹 id (최소 금액 찾을 때 써요)
  seoul?: boolean;    // 결혼식장: 서울이면 true
  estimate?: Place['estimate'];
  hallPrice?: Place['hallPrice'];
}

const add = (out: CartItem[], cat: CartCat | ((g: Group) => CartCat), groups: Group[], extra?: (g: Group) => Partial<CartItem>) => {
  for (const g of groups) {
    const c = typeof cat === 'function' ? cat(g) : cat;
    g.items.forEach((p, i) => out.push({ key: `${c}:${g.id}-${i + 1}`, cat: c, name: p.name, sub: g.title, group: g.id, estimate: p.estimate, hallPrice: p.hallPrice, ...(extra?.(g) ?? {}) }));
  }
};

export function cartCatalog(): CartItem[] {
  const out: CartItem[] = [];
  add(out, 'hall', hallGroups, (g) => ({ seoul: g.id.startsWith('seoul') }));
  add(out, (g) => g.id as CartCat, sdmGroups);
  add(out, 'suit', suitGroups);
  add(out, 'ring', ringGroups);
  add(out, 'hanbok', hanbokGroups);
  add(out, 'gift', giftGroups);
  return out;
}

// 업체 금액이 없을 때 쓰는 공개 통계 (한국소비자원 참가격 집계 인용 보도, 2026년)
export const fallback = {
  mealPerPerson: 80000,   // 서울 1인당 식대 중간값
  hallRental: 6300000,    // 서울 대관료 중간값
  guests: 200,            // 서울 최소 보증인원 중간값
  sdmPackage: 2920000,    // 스드메 패키지 전국 중간값
};

// 업체 금액이 없을 때 쓰는 최소(또는 중간) 기준 금액. 키는 'cat' 또는 'cat:groupId' (그룹이 먼저)
// per: total=한 번에, item=1개 × 하객 수
export interface MinRule { amount: number; per: 'total' | 'item'; how: string; source: string; min: boolean }
export const minimums: Record<string, MinRule> = {
  studio: { amount: 1320000, per: 'total', how: '스튜디오 촬영 중간가격', source: '한국소비자원 조사(2025년 8월) 인용 보도', min: false },
  dress: { amount: 1550000, per: 'total', how: '드레스 중간가격', source: '한국소비자원 조사(2025년 8월) 인용 보도', min: false },
  makeup: { amount: 770000, per: 'total', how: '메이크업 중간가격', source: '한국소비자원 조사(2025년 8월) 인용 보도', min: false },
  snap: { amount: 297000, per: 'total', how: '웨딩스냅 최저 거래가 (평균 38.9만 원)', source: '숨고 웨딩 사진 촬영 가격 정보', min: true },
  'suit:luxury': { amount: 400000, per: 'total', how: '맞춤 예복 1벌 40만~120만 원 중 최저', source: '예복 맞춤 비용 정리 글', min: true },
  'suit:cheongdam': { amount: 400000, per: 'total', how: '맞춤 예복 1벌 40만~120만 원 중 최저', source: '예복 맞춤 비용 정리 글', min: true },
  suit: { amount: 80000, per: 'total', how: '예복 대여 1벌 8만~25만 원 중 최저', source: '예복 대여 비용 정리 글', min: true },
  'ring:cheongdam': { amount: 1500000, per: 'total', how: '18K 1돈 반지 약 75만 원 × 2개', source: '온라인 쇼핑몰 표시가(2026)', min: true },
  ring: { amount: 1000000, per: 'total', how: '14K 1돈 반지 약 50만 원 × 2개', source: '온라인 쇼핑몰 표시가(2026)', min: true },
  hanbok: { amount: 160000, per: 'total', how: '대여 1인 8만 원부터 × 어머님 2분', source: '한복 대여 비용 정리 글', min: true },
  gift: { amount: 3000, per: 'item', how: '답례품 1개 3천~8천 원 중 최저', source: '답례품 가격 정리 글', min: true },
};
export const minFor = (cat: string, group: string) => minimums[`${cat}:${group}`] ?? minimums[cat];
