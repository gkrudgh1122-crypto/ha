// D-day 준비 일정표: 결혼식 날짜를 기준으로 시기별로 해야 할 일을 정리했어요.
// days 는 결혼식 날짜로부터의 날짜 차이(음수 = 본식 전)이고, 페이지에서 계산해 보여줘요.
export type DdayTask = {
  id: string;
  title: string;
  desc: string;
  href?: string;
  hrefLabel?: string;
};

export type DdayPeriod = {
  id: string;
  label: string;
  days: number;
  when: string;
  items: DdayTask[];
};

export const ddayPeriods: DdayPeriod[] = [
  {
    id: 'd180',
    label: 'D-180',
    days: -180,
    when: '결혼 6개월 전',
    items: [
      { id: 'd180-hall', title: '예식 날짜·시간·식장 계약 확정', desc: '웨딩홀 상담으로 대관료·식대·최소 보증 인원을 확인하고 계약금과 날짜 변경 조건을 정리해요.', href: 'wedding/hall/', hrefLabel: '웨딩홀 보기' },
      { id: 'd180-budget', title: '전체 예산과 분담 정하기', desc: '예식·스드메·혼수·신혼여행 항목별로 예산을 나눠 적어 두면 나중에 결정이 빨라요.', href: 'wedding/cost/', hrefLabel: '예상 비용 보기' },
      { id: 'd180-sdm', title: '스드메 후보 알아보기', desc: '스튜디오·드레스·메이크업 업체의 공개 가격과 일정을 비교해요.', href: 'wedding/sdm/', hrefLabel: '스드메 보기' },
    ],
  },
  {
    id: 'd120',
    label: 'D-120',
    days: -120,
    when: '결혼 4개월 전',
    items: [
      { id: 'd120-sdm', title: '스드메 계약', desc: '스튜디오 촬영일, 드레스 가봉·본식 대여일, 메이크업·헤어 시간을 함께 정해요.', href: 'wedding/sdm/', hrefLabel: '스드메 보기' },
      { id: 'd120-suit', title: '예복·혼주한복·웨딩링 준비', desc: '신랑 예복은 맞춤이면 가봉 기간이 필요하고, 웨딩링은 사이즈와 각인을 확인해요.', href: 'wedding/suit/', hrefLabel: '예복 보기' },
      { id: 'd120-trip', title: '신혼여행 항공권·숙소 예약', desc: '날짜가 정해지면 일찍 예약할수록 선택지가 많아요.', href: 'honeymoon/', hrefLabel: '신혼여행 보기' },
    ],
  },
  {
    id: 'd90',
    label: 'D-90',
    days: -90,
    when: '결혼 3개월 전',
    items: [
      { id: 'd90-snap', title: '본식스냅·영상 업체 계약', desc: '본식 당일 촬영 동선과 촬영 인원·시간을 확인해요.', href: 'wedding/sdm/snap/', hrefLabel: '스냅 보기' },
      { id: 'd90-home', title: '신혼집 입주 일정·혼수 목록 만들기', desc: '입주·가전 설치 날짜를 먼저 정하고 필요한 가전·가구를 목록으로 정리해요.', href: 'home/', hrefLabel: '혼수 보기' },
      { id: 'd90-invite', title: '청첩장 문구·하객 명단 준비', desc: '보내실 분 명단을 정리하고 청첩장 인쇄 기간을 확인해요.', href: 'posts/wedding-invitation-guide/', hrefLabel: '청첩장 가이드' },
    ],
  },
  {
    id: 'd60',
    label: 'D-60',
    days: -60,
    when: '결혼 2개월 전',
    items: [
      { id: 'd60-invite', title: '청첩장 주문·인쇄', desc: '모바일 청첩장도 함께 준비하면 전달이 빠르고 답장을 받기 좋아요.' },
      { id: 'd60-gift', title: '답례품 주문', desc: '수량은 하객 수가 아니라 가구 수로 세고 약간 여유 있게 준비해요.', href: 'wedding/gift/', hrefLabel: '답례품 보기' },
      { id: 'd60-fit', title: '스튜디오 촬영·드레스 가봉 확인', desc: '촬영 소품, 드레스 수선 일정, 본식 대여 날짜를 업체와 다시 맞춰요.' },
      { id: 'd60-yedan', title: '예단·예물 범위 정리', desc: '양가에서 미리 협의한 범위만 간단히 정리해요.', href: 'posts/wedding-yedan-guide/', hrefLabel: '예단 가이드' },
    ],
  },
  {
    id: 'd30',
    label: 'D-30',
    days: -30,
    when: '결혼 1개월 전',
    items: [
      { id: 'd30-final', title: '최종 하객 인원·식순 확정', desc: '식장에 최종 인원과 식사 인원을 알리고 사회자·축가·식순을 확정해요.' },
      { id: 'd30-fit', title: '혼주한복·부케·답례품 수령 일정 확인', desc: '수령 날짜와 보관 장소를 정해 두면 당일 동선이 편해요.', href: 'wedding/hanbok/', hrefLabel: '혼주한복 보기' },
      { id: 'd30-trip', title: '신혼여행 여권·예약 내역 확인', desc: '여권 유효기간과 항공·숙소 예약 내역, 공항 이동 시간을 점검해요.' },
      { id: 'd30-movein', title: '신혼집 입주·가전 설치 일정 점검', desc: '입주청소 뒤 가전 설치가 이어지도록 순서를 확인해요.', href: 'posts/newlywed-home-move-in-guide/', hrefLabel: '입주 가이드' },
    ],
  },
  {
    id: 'd7',
    label: 'D-7',
    days: -7,
    when: '결혼 1주일 전',
    items: [
      { id: 'd7-attend', title: '최종 참석 인원·좌석표 식장에 전달', desc: '달라진 인원과 식사 요청 사항을 식장에 알려요.' },
      { id: 'd7-clothes', title: '드레스·예복·한복·신발 최종 점검', desc: '단추·지퍼·구두 굽까지 확인하고 수선할 것이 있으면 바로 맡겨요.' },
      { id: 'd7-kit', title: '당일 준비물·비상 키트 챙기기', desc: '반지, 청첩장, 서약서, 핀·실·밴드 같은 비상 키트를 한 가방에 모아요.', href: 'posts/wedding-day-checklist/', hrefLabel: '당일 체크리스트' },
      { id: 'd7-pack', title: '신혼여행 짐 싸기 시작', desc: '항공·숙소 예약 내역과 충전기, 상비약을 미리 챙겨 두면 여유로워요.' },
    ],
  },
  {
    id: 'dday',
    label: 'D-Day',
    days: 0,
    when: '결혼식 당일',
    items: [
      { id: 'dday-bag', title: '아침 준비물 최종 확인', desc: '반지·서약서·청첩장·현금을 챙겼는지 한 번 더 확인해요.' },
      { id: 'dday-move', title: '스드메·스냅·영상 동선 확인', desc: '신부대기실 도착 시간과 촬영·메이크업·식장 이동 순서를 확인해요.' },
      { id: 'dday-hall', title: '식장 도착·정산 확인', desc: '신부대기실, 식사 공간, 정산실 위치와 축의금 정산 방법을 확인해요.' },
      { id: 'dday-go', title: '예식 후 신혼여행 출발 준비', desc: '여권·항공권·숙소 예약 내역을 가방에 넣고 출발 시간을 확인해요.' },
    ],
  },
];
