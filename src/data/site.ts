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

// 결혼 준비 하위 페이지마다 제목 아래 부제와 메타 설명을 따로 둬요 (전부 같은 문구가 되지 않도록)
export const weddingSubMeta: Record<WeddingSubKey, { desc: string; meta: string }> = {
  hall: {
    desc: '서울·경기·인천 웨딩홀의 위치, 상담 전화, 공개 정가 정보를 한눈에 비교하세요.',
    meta: '서울·경기·인천 웨딩홀의 위치, 상담 예약 전화, 공개 정가 식대·대관료 정보를 비교해 보세요.',
  },
  sdm: {
    desc: '스튜디오·드레스·메이크업·스냅 업체의 공개 가격과 상담 정보를 모았어요.',
    meta: '결혼 스드메 업체(스튜디오·드레스·메이크업·스냅)의 공개 가격, 상담 전화, 분위기 사진을 비교해 보세요.',
  },
  suit: {
    desc: '명품·맞춤 예복부터 청담·종로 대여까지 신랑 예복 업체의 가격과 상담 정보를 비교하세요.',
    meta: '신랑 예복 맞춤·대여 업체를 명품·청담·종로로 나눠 공개 가격, 상담 전화, 공식 홈페이지를 정리했어요.',
  },
  ring: {
    desc: '명품 브랜드·청담 주얼리·종로 귀금속 웨딩링 매장의 가격과 상담 정보를 비교하세요.',
    meta: '웨딩링(커플링) 명품 브랜드, 청담 주얼리, 종로 귀금속 매장의 공개 가격과 상담 전화를 비교해 보세요.',
  },
  hanbok: {
    desc: '혼주한복 대여·맞춤 매장의 비용과 상담 정보를 확인하세요.',
    meta: '혼주한복 대여·맞춤 매장의 비용, 지점, 상담 정보를 정리했어요.',
  },
  gift: {
    desc: '떡·한과·수건·커피·건강식품·생활용품 답례품 업체의 가격과 특징을 모았어요.',
    meta: '결혼 답례품 업체(답례떡·한과·수건·커피·꿀·생활용품)의 가격, 최소 주문 수량, 문구 인쇄 여부를 비교해 보세요.',
  },
  cost: {
    desc: '결혼식장·스드메·예복·웨딩링·혼주한복·답례품 예상 비용을 항목별로 계산해 보세요.',
    meta: '결혼식장·스드메·예복·웨딩링·혼주한복·답례품 예상 비용을 공개 자료로 계산해 보고, 업체를 담아 총비용을 확인하세요.',
  },
};

// 스드메 세부 탭(스튜디오·드레스·메이크업·스냅)의 부제와 메타 설명
export const sdmPartMeta: Record<string, { desc: string; meta: string }> = {
  studio: {
    desc: '웨딩 스튜디오 업체의 공개 가격과 상담 전화를 비교하세요.',
    meta: '웨딩 스튜디오 업체의 공개 가격, 상담 전화, 분위기 사진을 비교해 보세요.',
  },
  dress: {
    desc: '웨딩드레스 대여 업체의 공개 가격과 상담 전화를 비교하세요.',
    meta: '웨딩드레스 대여 업체의 공개 가격, 상담 전화, 분위기 사진을 비교해 보세요.',
  },
  makeup: {
    desc: '웨딩 메이크업·헤어 업체의 공개 가격과 상담 전화를 비교하세요.',
    meta: '웨딩 메이크업·헤어 업체의 공개 가격, 상담 전화, 분위기 사진을 비교해 보세요.',
  },
  snap: {
    desc: '본식스냅·웨딩스냅·아이폰스냅 업체의 공개 가격과 공식 링크를 모았어요.',
    meta: '본식스냅·웨딩스냅·아이폰스냅 업체의 공개 가격, 상담 전화, 공식 홈페이지·인스타그램 링크를 비교해 보세요.',
  },
};

// base 경로(/ha/)를 붙여 주는 도우미
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  return base + path.replace(/^\//, '');
}

// 첫 화면 사진. 링크 공유 미리보기(og:image) 기본 사진으로도 같은 상수를 써요(같은 사진, 한 곳에서 관리)
// 첫 화면 사진: Pexels 무료 라이선스 (Moon Wedding Studio) https://www.pexels.com/photo/8687072/
export const heroImage = 'images/hero-mag.jpg';
