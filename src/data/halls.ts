// 결혼식장 목록 카드·지도·필터에 쓰는 데이터를 directory.ts 의 원본에서 만들어요.
// 없는 정보(사진·수용 인원·가까운 역 등)는 지어내지 않고, 공개 자료에 확인된 값만 넣어요.
import { allHalls, mapLink, instaOf, type Place } from './directory';
import { hallCoords } from './hallCoords';
import { hallLogoOf } from './hallLogos';
import { url } from './site';

export type LightTone = 'bright' | 'dark' | 'out';

export interface HallCard {
  slug: string;
  wishKey: string;
  href: string;
  name: string;
  groupId: string;
  groupTitle: string;
  sido: string;
  sigungu: string;
  district: string;
  area: string;
  station?: string;
  type: string;
  forms: string[];
  lightRaw?: string;
  lights: { label: string; tone: LightTone }[];
  lightTones: LightTone[];
  guests?: number;
  capacity?: string;
  meal?: number;
  rental?: number;
  priceSource?: string;
  priceAt?: string;
  phone?: string;
  insta?: string;
  mapUrl: string;
  desc?: string;
  // 공식 홈페이지에서 확인한 대표 마크 (없으면 글씨 없는 웨딩홀 심볼)
  logo: string;
  logoDark: boolean;
  lat: number;
  lng: number;
  search: string;
}

// 형태 필터: 원본 type 문자열을 큰 분류로 묶어요 (한 업체가 여러 분류에 속할 수 있어요)
const FORM_ORDER = ['컨벤션', '호텔', '채플', '하우스', '가든·야외', '한옥', '웨딩홀', '스몰'] as const;
export type FormKey = (typeof FORM_ORDER)[number];
export const formOptions = FORM_ORDER.map((label) => ({ value: label, label }));

const formsOf = (type: string): FormKey[] => {
  const out: FormKey[] = [];
  if (type.includes('컨벤션')) out.push('컨벤션');
  if (type.includes('호텔')) out.push('호텔');
  if (type.includes('채플')) out.push('채플');
  if (type.includes('한옥')) out.push('한옥');
  if (/가든|야외|루프탑/.test(type)) out.push('가든·야외');
  if (type.includes('하우스')) out.push('하우스');
  if (type.includes('웨딩홀')) out.push('웨딩홀');
  if (type.includes('스몰')) out.push('스몰');
  return out;
};

export const lightOptions = [
  { value: 'bright', label: '밝은 홀' },
  { value: 'dark', label: '어두운 홀' },
  { value: 'out', label: '야외' },
] as const;

// 하객 수(최소 보증 인원) 필터 구간
export const guestBuckets = [
  { value: 'g100', label: '100명 이하', min: 0, max: 100 },
  { value: 'g200', label: '100~200명', min: 100, max: 200 },
  { value: 'g300', label: '200~300명', min: 200, max: 300 },
  { value: 'g300p', label: '300명 이상', min: 300, max: 99999 },
] as const;

const lightsOf = (light?: string): { label: string; tone: LightTone }[] =>
  light
    ? light
        .split('·')
        .map((t) => t.trim())
        .filter(Boolean)
        .map((label) => ({ label, tone: (label.includes('어두운') ? 'dark' : label.includes('야외') ? 'out' : 'bright') as LightTone }))
    : [];

const sidoOf = (groupId: string) => (groupId === 'seoul' ? '서울' : groupId === 'incheon' ? '인천' : '경기');

// area 첫 토막이 시군구예요. 예외만 고쳐요. ('반포·신사·잠실' → 서초)
const AREA_FIX: Record<string, string> = { '반포·신사·잠실': '서초' };
const sigunguOf = (area: string) => {
  const clean = area.replace(/\(.*?\)/g, ' ').trim();
  if (AREA_FIX[clean]) return AREA_FIX[clean];
  const first = clean.split(/[\s·]+/).filter(Boolean)[0] ?? '';
  return first.replace(/역$/, '') || first;
};
const districtOf = (sigungu: string, sido: string) => {
  if (/(구|시|군)$/.test(sigungu)) return sigungu;
  if (sigungu === '양평') return '양평군';
  if (sido === '경기') return `${sigungu}시`;
  return `${sigungu}구`;
};

// 가까운 역: 식장 설명(desc)이나 지역(area)에 역 이름이 적힌 곳만 넣어요. (추측해서 넣지 않아요)
const STATION: Record<string, string> = {
  'seoul-15': '삼성역',
  'seoul-16': '청담역',
  'seoul-18': '학동역',
  'seoul-20': '천호역',
  'seoul-26': '문래역',
  'seoul-28': '마곡나루역',
  'seoul-31': '여의도역',
  'seoul-32': '구로디지털단지역',
  'seoul-33': '마포역',
  'seoul-34': '합정역',
  'seoul-41': '건대입구역',
  'seoul-42': '강변역',
  'seoul-43': '군자역',
  'seoul-45': '왕십리역',
  'seoul-47': '하계역',
  'suwon-2': '수원역',
  'suwon-7': '수원역',
  'suwon-9': '수원시청역',
  'suwon-10': '영통역',
  'suwon-11': '수원시청역',
  'suwon-13': '수원역',
  'seongnam-2': '판교역',
  'yongin-3': '기흥역',
  'anyang-1': '평촌역',
  'bucheon-3': '상동역',
  'incheon-1': '부평역',
  'incheon-2': '갈산역',
  'incheon-12': '문학경기장역',
  'seoul-48': '디지털미디어시티역',
  'seoul-49': '청량리역',
  'seoul-50': '을지로4가역',
  'seoul-51': '문래역',
  'seoul-55': '국회의사당역',
  'seoul-56': '신논현역',
  'seoul-57': '발산역',
  'seoul-58': '잠실역',
  'seoul-59': '발산역',
  'seoul-60': '신도림역',
  'seoul-61': '압구정로데오역',
  'seoul-62': '남부터미널역',
  'seoul-64': '천호역',
  'seoul-67': '을지로입구역',
  'seoul-68': '잠실역',
  'seoul-69': '문정역',
  'seoul-71': '명동역',
  'seoul-72': '회기역',
  'seoul-79': '여의도역',
  'seoul-81': '신도림역',
  'seoul-85': '장지역',
  'goyang-4': '대화역',
  'anyang-3': '명학역',
  'anyang-4': '범계역',
  'bucheon-4': '부천역',
  'incheon-17': '굴포천역',
  'incheon-19': '주안역',
  'seongnam-8': '야탑역',
  'goyang-7': '화정역',
  'seoul-88': '역삼역',
  'seoul-89': '선릉역',
  'seoul-92': '명동역',
  'seoul-95': '문정역',
  'seoul-96': '당산역',
  'seoul-97': '양재역',
  'seoul-99': '강동역',
  'seoul-109': '동묘앞역',
  'seoul-112': '양재시민의숲역',
  'seoul-115': '하계역',
  'seoul-116': '강남역',
  'seoul-117': '신설동역',
  'seoul-121': '성신여대입구역',
  'seoul-122': '신도림역',
  'seoul-123': '구로역',
};

// 수용 인원: 설명이나 가격 안내에 "최대 N명"·"수용 N명"처럼 적힌 곳만 넣어요.
const CAPACITY: Record<string, string> = {
  'seoul-12': '300명',
  'seoul-41': '300명',
  'seoul-42': '250~300명',
  'seoul-43': '200명',
  'seongnam-3': '32~52명',
  'suwon-16': '50~200명',
  'outdoor-1': '500명',
  'outdoor-3': '400명',
  'incheon-10': '50~200명',
  'seongnam-8': '550명',
  'seongnam-9': '600명',
  'seongnam-10': '100명',
  'goyang-7': '900명',
  'incheon-21': '200명',
  'suwon-19': '850명',
  'suwon-20': '800명',
  'seoul-86': '150명',
  'seoul-87': '300명',
  'seoul-88': '200명',
  'seoul-89': '180명',
  'seoul-90': '500명',
  'seoul-91': '300명',
  'seoul-92': '400명',
  'seoul-93': '400명',
  'seoul-94': '750명',
  'seoul-95': '800명',
  'seoul-96': '1,200명',
  'seoul-97': '600명',
  'seoul-98': '500명',
  'seoul-99': '1,300명',
  'seoul-100': '250명',
  'seoul-101': '400명',
  'seoul-102': '600명',
  'seoul-103': '70명',
  'seoul-104': '400명',
  'seoul-105': '700명',
  'seoul-106': '200명',
  'seoul-107': '40명',
  'seoul-108': '300명',
  'seoul-109': '800명',
  'seoul-110': '150명',
  'seoul-111': '450명',
  'seoul-112': '950명',
  'seoul-113': '800명',
  'seoul-114': '150명',
  'seoul-115': '850명',
  'seoul-116': '500명',
  'seoul-117': '120명',
  'seoul-118': '80명',
  'seoul-119': '400명',
  'seoul-120': '800명',
  'seoul-121': '200명',
  'seoul-122': '2,200명',
  'seoul-123': '850명',
};

export const hallCards: HallCard[] = allHalls().map(({ slug, group, place }) => {
  const p: Place = place;
  const area = p.area ?? '';
  const sido = sidoOf(group.id);
  const sigungu = sigunguOf(area);
  const lights = lightsOf(p.light);
  const coord = hallCoords[slug] ?? [37.5665, 126.978];
  const station = STATION[slug];
  const forms = formsOf(p.type ?? '');
  const logo = hallLogoOf(slug);
  const hp = p.hallPrice;
  const searchText = [
    p.name,
    area,
    sigungu,
    districtOf(sigungu, sido),
    group.title,
    p.type ?? '',
    p.light ?? '',
    station ?? '',
    p.desc ?? '',
    ...(p.halls ?? []),
  ]
    .join(' ')
    .toLowerCase();
  return {
    slug,
    wishKey: `hall:${slug}`,
    href: url(`wedding/hall/${slug}/`),
    name: p.name,
    groupId: group.id,
    groupTitle: group.title,
    sido,
    sigungu,
    district: districtOf(sigungu, sido),
    area,
    station,
    type: p.type ?? '',
    forms,
    lightRaw: p.light,
    lights,
    lightTones: lights.map((l) => l.tone),
    guests: hp?.minGuests,
    capacity: CAPACITY[slug],
    meal: hp?.meal,
    rental: hp?.rental,
    priceSource: hp?.source,
    priceAt: hp?.at,
    phone: p.phone,
    insta: instaOf(p),
    mapUrl: mapLink(p.name),
    desc: p.desc,
    logo: logo.src,
    logoDark: Boolean(logo.dark),
    lat: coord[0],
    lng: coord[1],
    search: searchText.replace(/\s+/g, ' ').trim(),
  };
});

// 필터 버튼에 쓸 시도·시군구 목록 (데이터에 있는 순서대로)
export const sidoOptions = [...new Set(hallCards.map((h) => h.sido))];
export const sigunguOptions = (() => {
  const map = new Map<string, { value: string; sidos: string[]; count: number }>();
  for (const h of hallCards) {
    const row = map.get(h.sigungu) ?? { value: h.sigungu, sidos: [], count: 0 };
    if (!row.sidos.includes(h.sido)) row.sidos.push(h.sido);
    row.count += 1;
    map.set(h.sigungu, row);
  }
  return [...map.values()];
})();

export const hallCount = hallCards.length;
