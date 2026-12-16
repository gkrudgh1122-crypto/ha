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
  seoul?: boolean;    // 결혼식장: 서울이면 true
  estimate?: Place['estimate'];
}

const add = (out: CartItem[], cat: CartCat | ((g: Group) => CartCat), groups: Group[], extra?: (g: Group) => Partial<CartItem>) => {
  for (const g of groups) {
    const c = typeof cat === 'function' ? cat(g) : cat;
    g.items.forEach((p, i) => out.push({ key: `${c}:${g.id}-${i + 1}`, cat: c, name: p.name, sub: g.title, estimate: p.estimate, ...(extra?.(g) ?? {}) }));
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
  studio: 1290000,        // 웨딩 사진 촬영 평균
};
