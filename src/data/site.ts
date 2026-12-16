// 사이트 전체 설정. 이름, 카테고리, 공통 제휴 링크를 여기서 바꿔요.

export const site = {
  name: '라이프노트',
  description: '결혼식장, 스드메, 혼주한복, 답례품부터 혼수 가전·가구와 신혼여행까지. 결혼 준비 정보와 구매 링크를 한곳에 모았어요.',
  // 애드센스 승인 후 'ca-pub-...' 값을 넣으면 광고 자리가 켜져요. 비어 있으면 광고 자리는 보이지 않아요.
  adsenseClient: '',
  // 문의 메일 주소. 비어 있으면 문의 페이지에 [문의 이메일]로 보여요.
  contactEmail: '',
};

// 신혼여행 페이지의 항공권 배너 링크 (아고다·트립닷컴 제휴 링크를 넣으세요)
export const flightLinks = {
  tripcom: '',
  // 숙소 링크와 같은 아고다 제휴 ID(cid)로 항공권 검색 첫 화면을 열어요
  agoda: 'https://www.agoda.com/ko-kr/flights?cid=1952352',
};

export const categories = {
  wedding: { label: '결혼 준비', en: 'WEDDING', path: 'wedding/hall/', desc: '결혼식장 · 스드메 · 예복 · 웨딩링 · 혼주한복 · 답례품' },
  home: { label: '혼수 가전·가구', en: 'HOME', path: 'home/', desc: '신혼집 가전 · 가구 · 구매 링크' },
  honeymoon: { label: '신혼여행', en: 'HONEYMOON', path: 'honeymoon/', desc: '숙소 · 항공권 예약' },
} as const;

export const weddingSubs = {
  hall: '결혼식장',
  sdm: '스드메',
  suit: '예복·옷대여',
  ring: '웨딩링',
  hanbok: '혼주한복',
  gift: '답례품',
  cost: '예상 비용',
} as const;

export type CategoryKey = keyof typeof categories;
export type WeddingSubKey = keyof typeof weddingSubs;

// base 경로(/ha/)를 붙여 주는 도우미
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  return base + path.replace(/^\//, '');
}

// 첫 화면 사진. 링크 공유 미리보기(og:image) 기본 사진으로도 같은 상수를 써요(같은 사진, 한 곳에서 관리)
export const heroImage = 'images/hero-kr.jpg';
