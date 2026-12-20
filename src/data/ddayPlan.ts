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
    id: 'd365',
    label: 'D-365',
    days: -365,
    when: '결혼 1년 전',
    items: [
      { id: 'd365-date', title: '결혼 시기·예식 형태 정하기', desc: '계절, 토요일·일요일, 호텔·하우스·컨벤션 같은 예식 형태를 두 사람이 먼저 정해요.', href: 'posts/wedding-prep-order/', hrefLabel: '준비 순서 보기' },
      { id: 'd365-meet', title: '양가 인사·상견례', desc: '양가 어른께 인사드리고 예식 시기와 규모를 함께 이야기해요.', href: 'posts/wedding-parents-meeting-guide/', hrefLabel: '상견례 가이드' },
      { id: 'd180-budget', title: '전체 예산과 분담 정하기', desc: '예식·스드메·혼수·신혼여행 항목별로 예산을 나눠 적어 두면 나중에 결정이 빨라요.', href: 'wedding/cost/', hrefLabel: '예상 비용 보기' },
    ],
  },
  {
    id: 'd300',
    label: 'D-300',
    days: -300,
    when: '결혼 10개월 전',
    items: [
      { id: 'd300-tour', title: '웨딩홀 투어·후보 비교', desc: '인기 날짜는 1년 전부터 마감돼요. 대관료·식대·최소 보증 인원을 2~3곳 비교해요.', href: 'wedding/hall/', hrefLabel: '웨딩홀 보기' },
      { id: 'd180-hall', title: '예식 날짜·시간·식장 계약 확정', desc: '계약금과 날짜 변경·취소 조건, 식사 메뉴 시식 날짜를 확인해요.', href: 'wedding/hall/', hrefLabel: '웨딩홀 보기' },
    ],
  },
  {
    id: 'd240',
    label: 'D-240',
    days: -240,
    when: '결혼 8개월 전',
    items: [
      { id: 'd180-sdm', title: '스드메 후보 알아보기', desc: '스튜디오·드레스·메이크업 업체의 공개 가격과 분위기를 비교해요.', href: 'wedding/sdm/', hrefLabel: '스드메 보기' },
      { id: 'd240-house', title: '신혼집 지역·입주 시기 정하기', desc: '출퇴근 거리와 예산을 보고 지역을 좁히고, 입주를 예식 전후 언제로 할지 정해요.', href: 'posts/newlywed-home-move-in-guide/', hrefLabel: '입주 가이드' },
      { id: 'd240-trip', title: '신혼여행지 정하기', desc: '예식 날짜의 계절과 날씨, 비행시간을 보고 여행지를 고르면 예약이 쉬워요.', href: 'honeymoon/', hrefLabel: '신혼여행 보기' },
    ],
  },
  {
    id: 'd180',
    label: 'D-180',
    days: -180,
    when: '결혼 6개월 전',
    items: [
      { id: 'd120-sdm', title: '스드메 계약', desc: '스튜디오 촬영일, 드레스 가봉·본식 대여일, 메이크업·헤어 시간을 함께 정해요.', href: 'wedding/sdm/', hrefLabel: '스드메 보기' },
      { id: 'd120-trip', title: '신혼여행 항공권·숙소 예약', desc: '날짜가 정해지면 일찍 예약할수록 선택지가 많고 가격도 안정적이에요.', href: 'honeymoon/', hrefLabel: '신혼여행 보기' },
      { id: 'd90-snap', title: '본식스냅·영상 업체 계약', desc: '인기 작가는 일찍 마감돼요. 촬영 인원·시간과 원본 제공 여부를 확인해요.', href: 'wedding/sdm/snap/', hrefLabel: '스냅 보기' },
    ],
  },
  {
    id: 'd150',
    label: 'D-150',
    days: -150,
    when: '결혼 5개월 전',
    items: [
      { id: 'd150-studio', title: '스튜디오 촬영 준비', desc: '촬영 콘셉트와 촬영용 드레스 셀렉 날짜를 정하고, 소품·헤어 스타일을 미리 골라 둬요.', href: 'wedding/sdm/studio/', hrefLabel: '스튜디오 보기' },
      { id: 'd150-ring', title: '웨딩링 고르기', desc: '여러 매장을 둘러보고 디자인과 예산을 정해요. 주문 제작은 4~6주가 걸려요.', href: 'wedding/ring/', hrefLabel: '웨딩링 보기' },
    ],
  },
  {
    id: 'd120',
    label: 'D-120',
    days: -120,
    when: '결혼 4개월 전',
    items: [
      { id: 'd120-suit', title: '예복·혼주한복·웨딩링 준비', desc: '신랑 예복은 맞춤이면 가봉 기간이 필요하고, 웨딩링은 사이즈와 각인을 확인해요.', href: 'wedding/suit/', hrefLabel: '예복 보기' },
      { id: 'd90-home', title: '신혼집 계약·혼수 목록 만들기', desc: '입주·가전 설치 날짜를 먼저 정하고 필요한 가전·가구를 목록으로 정리해요.', href: 'home/', hrefLabel: '혼수 보기' },
      { id: 'd60-yedan', title: '예단·예물 범위 정리', desc: '양가에서 미리 협의한 범위만 간단히 정리해요.', href: 'posts/wedding-yedan-guide/', hrefLabel: '예단 가이드' },
    ],
  },
  {
    id: 'd90',
    label: 'D-90',
    days: -90,
    when: '결혼 3개월 전',
    items: [
      { id: 'd60-fit', title: '스튜디오 촬영·드레스 가봉', desc: '촬영을 마치고 본식 드레스 가봉 일정과 수선 내용을 업체와 맞춰요.' },
      { id: 'd90-invite', title: '청첩장 문구·하객 명단 준비', desc: '보내실 분 명단을 정리하고 청첩장 인쇄 기간을 확인해요.', href: 'posts/wedding-invitation-guide/', hrefLabel: '청첩장 가이드' },
      { id: 'd90-mc', title: '사회자·축가·주례 부탁하기', desc: '부탁할 분께 미리 말씀드리고 식순에 맞춰 시간을 확인해요.' },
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
      { id: 'd60-buy', title: '가전·가구 구매와 배송일 맞추기', desc: '입주 날짜에 맞춰 대형 가전·가구 배송과 설치 날짜를 잡아요.', href: 'home/', hrefLabel: '혼수 보기' },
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
    id: 'd14',
    label: 'D-14',
    days: -14,
    when: '결혼 2주 전',
    items: [
      { id: 'd14-invite', title: '청첩장 전달 마무리', desc: '아직 못 드린 분께 모바일 청첩장을 보내고 참석 여부를 확인해요.' },
      { id: 'd14-check', title: '업체별 최종 확인 연락', desc: '식장·메이크업·스냅·영상 업체에 도착 시간과 연락처를 다시 확인해요.' },
      { id: 'd14-care', title: '컨디션·피부 관리', desc: '새로운 시술은 피하고 충분히 자면서 컨디션을 맞춰요.' },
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
