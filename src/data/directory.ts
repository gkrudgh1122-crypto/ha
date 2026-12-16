// 결혼 준비 업체 목록. 업체를 추가하거나 고칠 때 이 파일만 바꾸면 돼요.
// 가격은 적지 않아요. 대관료·식대·견적은 업체 상담으로 안내해요.
// desc 는 출처(아이웨딩, 다나와, 지역 언론, 업체 공식 소개 등)에서 확인한 특징만 적어요.

export interface Place {
  name: string;
  area?: string;
  type?: string;
  desc?: string;
  // 홀 분위기: 출처나 직접 방문으로 확인한 경우에만 적어요
  light?: '밝은 홀' | '어두운 홀' | '밝은 홀·어두운 홀';
  // 식사 평점(5.0 만점, 소수점 한 자리). 실제 시식·후기 집계 등 근거가 있을 때만 적고 source 에 근거를 적어요
  meal?: { score: number; source: string };
  // 상세 정보: 공식 안내·직접 투어로 확인한 값만 적어요. 비워 두면 "상담 시 확인"으로 보여요
  facts?: Partial<Record<FactKey, string>>;
  factSource?: string;
  // 대표 사진 (public/ 아래 경로, 예: 'images/halls/sanglok.jpg')
  image?: string;
  // true 면 식장 공식 사진(사용 허락 받음). 비워 두면 "분위기 예시 사진"이라고 표시해요
  imageOfficial?: boolean;
  imageCredit?: string;
  // 식장 안의 세부 홀 이름 (공식 안내로 확인한 것만, 예: ['그랜드 볼룸'])
  halls?: string[];
  // 상담 예약 전화번호 (식장 공식 홈페이지 등에서 확인한 대표번호만)
  phone?: string;
  phoneSource?: string;
  // 하객·계약 후기에서 찾은 정보 (공식 금액 아님). 출처 주소와 후기 시기를 꼭 함께 적어요
  // 예: { label: '식대', value: '1인 7만 원대', source: '네이버 블로그 계약 후기', url: 'https://...', at: '2026년 5월' }
  reviews?: ReviewNote[];
  // 공식 홈페이지·공식 몰 주소 (답례품 업체처럼 온라인 위주인 곳)
  site?: string;
  // true 면 매장 없이 온라인으로만 파는 곳이라 네이버 지도 링크를 숨겨요
  online?: boolean;
  // 예상 비용 계산에 쓰는 업체별 금액 (공식 안내나 후기에서 확인한 값만). per: person(1인당) / total(총액) / item(1개당)
  // 결혼식장 정가 (할인가 말고 정가). meal=1인 식대, rental=대관료(꽃장식 포함이면 how 에 적기), minGuests=최소 보증인원
  hallPrice?: { meal: number; rental: number; minGuests?: number; how?: string; source: string; url?: string; at: string };
  estimate?: { amount: number; per: 'person' | 'total' | 'item'; source: string; at: string; how?: string; min?: boolean };
}

export interface ReviewNote {
  label: string;
  value: string;
  source: string;
  url?: string;
  at: string;
}

// 결혼식장 상세 페이지에 보여 줄 항목 (순서대로 표시)
export const factLabels = {
  exclusive: '단독홀 여부',
  seats: '식사 공간 좌석',
  pyebaek: '폐백실',
  dressing: '신부대기실·탈의실',
  settlement: '정산실',
  parking: '주차',
} as const;
export type FactKey = keyof typeof factLabels;

export interface Group {
  id: string;
  title: string;
  note?: string;
  // true 면 카드에 홀 분위기·식사 평점 칸을 보여 줘요
  rated?: boolean;
  items: Place[];
}

export const hallGroups: Group[] = [
  {
    id: 'seoul-gangnam',
    rated: true,
    title: '서울 강남·서초·송파',
    items: [
      { name: '상록아트홀', area: '강남', type: '컨벤션', desc: '아이웨딩 강남/서초 지역 인기 웨딩홀 1위로 소개된 곳', image: 'images/halls/seoul-gangnam-1.jpg', imageCredit: 'Pexels · Shalika Akalanka', phone: '02-564-5757', phoneSource: 'https://srwedding.co.kr/' },
      { name: '엘타워', area: '서초 양재', type: '대규모 컨벤션', desc: '대규모 호텔식 예식장으로 자주 소개되는 곳', image: 'images/halls/seoul-gangnam-2.jpg', imageCredit: 'Pexels · Denys Gromov', phone: '02-526-8600', phoneSource: 'https://eltower.com/' },
      { name: '하우스 오브 더 라움', area: '강남', type: '하우스 웨딩', desc: '하이엔드 하우스 웨딩으로 알려진 곳', image: 'images/halls/seoul-gangnam-3.jpg', imageCredit: 'Pexels · Alex Vo', phone: '02-6457-8100', phoneSource: 'https://houseoftheraum.co.kr/' },
      { name: '빌라드지디 수서', area: '강남 수서', type: '하우스 웨딩', desc: '하우스 웨딩 대표 브랜드로 소개되는 빌라드지디의 지점', image: 'images/halls/seoul-gangnam-4.jpg', imageCredit: 'Pexels · Wesley Davi', phone: '02-543-2555', phoneSource: 'http://suseovilladegd.com/WeddingReservation' },
      { name: '더채플앳대치', area: '강남 대치', type: '채플 웨딩', desc: '아이웨딩 웨딩홀 랭킹에 오른 채플형 웨딩홀', image: 'images/halls/seoul-gangnam-5.jpg', imageCredit: 'Pexels · Joanne May Teramoto', phone: '02-554-1121', phoneSource: 'https://www.thechapel.co.kr/home/index' },
      { name: '더채플앳논현', area: '강남 논현', type: '채플 웨딩', desc: '아이웨딩 강남/서초 인기 웨딩홀 목록에 오른 곳', image: 'images/halls/seoul-gangnam-6.jpg', imageCredit: 'Pexels · Yukio Kanno', phone: '02-562-1121', phoneSource: 'https://www.thechapel.co.kr/home/index' },
      { name: '그랜드힐컨벤션', area: '강남', type: '컨벤션', desc: '강남 지역 컨벤션 웨딩홀로 자주 언급되는 곳', image: 'images/halls/seoul-gangnam-7.jpg', imageCredit: 'Pexels · Raj', phone: '02-6964-7889', phoneSource: 'https://www.grandhill.co.kr/location' },
      { name: '더컨벤션', area: '반포·신사·잠실', type: '컨벤션', desc: '강남권에 여러 지점을 둔 컨벤션 웨딩홀(상담 번호는 반포점 기준)', image: 'images/halls/seoul-gangnam-8.jpg', imageCredit: 'Pexels · Huy Nguyễn', phone: '02-6243-6000', phoneSource: 'https://banpo.theconvention.co.kr/' },
      { name: 'JW 메리어트 호텔 서울', area: '서초 반포', type: '호텔 웨딩', desc: '그랜드 볼룸을 웨딩 공간으로 운영하는 호텔', halls: ['그랜드 볼룸'], image: 'images/halls/seoul-gangnam-9.jpg', imageCredit: 'Pexels · Mehmed Lukavackic', phone: '02-6282-6692', phoneSource: 'https://modules.marriott.com/weddings/seljw-jw-marriott-hotel-seoul/weddings' },
    ],
  },
  {
    id: 'seoul-central',
    rated: true,
    title: '서울 도심·강북',
    items: [
      { name: '아펠가모 공덕', area: '마포 공덕', type: '채플 웨딩', desc: '채플 웨딩을 원할 때 많이 찾는 아펠가모의 지점', image: 'images/halls/seoul-central-1.jpg', imageCredit: 'Pexels · Donna', phone: '02-2197-0230', phoneSource: 'https://www.apelgamo.com/home/wedding5' },
      { name: 'JW 메리어트 동대문 스퀘어 서울', area: '종로 동대문', type: '호텔 웨딩', desc: '도심 접근성이 좋은 호텔 웨딩 연회장', image: 'images/halls/seoul-central-2.jpg', imageCredit: 'Pexels · Raj', phone: '02-2276-3000', phoneSource: 'https://www.marriott.com/ko/hotels/seldp-jw-marriott-dongdaemun-square-seoul/weddings/' },
    ],
  },
  {
    id: 'seoul-public',
    title: '서울시 공공예식장',
    note: '서울시 "더 아름다운 결혼식" 예식장이에요. 서울시는 이런 예식 장소를 61곳 운영한다고 밝혔고, 예약은 공식 누리집에서 상담 신청 후 협력업체를 통해 확정해요.',
    items: [
      { name: '피움서울', area: '동작 대방역', type: '실내 공공예식장', desc: '하객 200명 수용, 대방역 도보 3분. 서울시 거주자·생활권자는 대관료 없이 신청 가능', image: 'images/halls/seoul-public-1.jpg', imageCredit: 'Pexels · Karen F', phone: '1899-2154', phoneSource: 'https://wedding.seoulwomen.or.kr/' },
      { name: '남산 한남 웨딩가든', area: '남산', type: '야외 공공예식장', desc: '남산 자락의 야외 웨딩가든', image: 'images/halls/seoul-public-2.jpg', imageCredit: 'Pexels · Rony Gonzalez', phone: '1899-2154', phoneSource: 'https://wedding.seoulwomen.or.kr/' },
      { name: '남산 호현 웨딩가든', area: '중구 남산', type: '야외 공공예식장', desc: '남산의 야외 웨딩가든', image: 'images/halls/seoul-public-3.jpg', imageCredit: 'Pexels · Alexander Mass', phone: '1899-2154', phoneSource: 'https://wedding.seoulwomen.or.kr/' },
      { name: '세종문화회관 예인마당', area: '종로 광화문', type: '야외 공공예식장', desc: '하객 100명 규모', image: 'images/halls/seoul-public-4.jpg', imageCredit: 'Pexels · Alina T', phone: '1899-2154', phoneSource: 'https://wedding.seoulwomen.or.kr/' },
      { name: '여의도 루프탑 웨딩홀', area: '영등포 여의도', type: '루프탑 공공예식장', desc: '하객 80명 규모의 소규모 예식', image: 'images/halls/seoul-public-5.jpg', imageCredit: 'Pexels · Mehmed Lukavackic', phone: '1899-2154', phoneSource: 'https://wedding.seoulwomen.or.kr/' },
      { name: '잠실 루프탑 웨딩홀', area: '송파 잠실', type: '루프탑 공공예식장', desc: '하객 80명 규모의 소규모 예식', image: 'images/halls/seoul-public-6.jpg', imageCredit: 'Pexels · Dmitry Ovsyannikov', phone: '1899-2154', phoneSource: 'https://wedding.seoulwomen.or.kr/' },
      { name: '압구정 루프탑 웨딩홀', area: '강남 압구정', type: '루프탑 공공예식장', desc: '하객 80명 규모의 소규모 예식', image: 'images/halls/seoul-public-7.jpg', imageCredit: 'Pexels · Murat Ak', phone: '1899-2154', phoneSource: 'https://wedding.seoulwomen.or.kr/' },
      { name: 'SETEC 컨벤션홀', area: '강남', type: '실내 공공예식장', desc: '하객 200명 규모', image: 'images/halls/seoul-public-8.jpg', imageCredit: 'Pexels · Jonathan Cooper', phone: '1899-2154', phoneSource: 'https://wedding.seoulwomen.or.kr/' },
    ],
  },
  {
    id: 'gyeonggi-suwon',
    rated: true,
    title: '경기 수원',
    items: [
      { name: '라마다플라자 수원호텔', area: '수원', type: '호텔 웨딩', desc: '경기도 후기 좋은 웨딩홀로 소개된 곳', image: 'images/halls/gyeonggi-suwon-1.jpg', imageCredit: 'Pexels · Masood Aslami', phone: '031-230-0025', phoneSource: 'https://www.ramadaplazasuwon.com/view/viewLink.do?page=homepage%2FENG%2Fwedding%2Fgrand' },
      { name: '노보텔 앰배서더 수원', area: '수원', type: '호텔 웨딩', desc: '수원역 인근 호텔 웨딩', image: 'images/halls/gyeonggi-suwon-2.jpg', imageCredit: 'Pexels · Laura Oliveira', phone: '031-547-6699', phoneSource: 'https://www.ambatel.com/novotel/suwon/ko/weddingList.do' },
      { name: '더아리엘 수원', area: '수원', type: '웨딩홀', desc: '경기도 후기 좋은 웨딩홀로 소개된 곳', image: 'images/halls/gyeonggi-suwon-3.jpg', imageCredit: 'Pexels · motioncoloursphotography lawrence Okyere Kwapong', phone: '031-214-9300', phoneSource: 'https://thearielsuwon.com/' },
      { name: '호텔리츠컨벤션웨딩', area: '수원', type: '컨벤션', desc: '화려한 꽃장식으로 언급되는 곳', light: '어두운 홀', image: 'images/halls/gyeonggi-suwon-4.jpg', imageCredit: 'Pexels · Juliano Astc', phone: '031-231-9000', phoneSource: 'http://lvfwedding.co.kr/' },
      { name: '호텔라뷔포레', area: '수원', type: '호텔 웨딩', desc: '수원 지역 호텔 웨딩홀', image: 'images/halls/gyeonggi-suwon-5.jpg', imageCredit: 'Pexels · Alex Vo', phone: '031-231-9000', phoneSource: 'http://lvfwedding.co.kr/' },
      { name: '에뜨왈드포레', area: '수원', type: '웨딩홀', desc: '수원 지역 인기 웨딩홀 목록에 오른 곳', image: 'images/halls/gyeonggi-suwon-6.jpg', imageCredit: 'Pexels · Vidal Balielo Jr.', phone: '031-267-0555', phoneSource: 'http://edforet.com/WeddingReservation' },
    ],
  },
  {
    id: 'gyeonggi-seongnam',
    rated: true,
    title: '경기 성남(분당·판교)',
    items: [
      { name: '라온제나 분당', area: '성남 야탑', type: '웨딩홀', desc: '교통이 좋고 홀이 예쁘다는 평가를 받는 곳', image: 'images/halls/gyeonggi-seongnam-1.jpg', imageCredit: 'Pexels · Vidal Balielo Jr.', phone: '031-705-1133', phoneSource: 'https://xn--910b48b72frwh73lz1c.com/' },
      { name: '판교 W스퀘어', area: '성남 판교', type: '웨딩홀', desc: '판교역 인근으로 접근성이 좋은 곳', light: '밝은 홀', image: 'images/halls/gyeonggi-seongnam-2.jpg', imageCredit: 'Pexels · atX', phone: '031-703-0116', phoneSource: 'https://w-square.kr/' },
      { name: '앤디쉬 그래비티 서울 판교', area: '성남 판교', type: '호텔 웨딩', desc: '판교의 호텔 웨딩', image: 'images/halls/gyeonggi-seongnam-3.jpg', imageCredit: 'Pexels · Vidal Balielo Jr.', phone: '031-539-4800', phoneSource: 'https://grp.josunhotel.com/meeting/wedding.do' },
      { name: '아연당', area: '성남 판교 백현동', type: '한옥 웨딩', desc: '숲길 안에 자리한 퓨전 한옥 웨딩 베뉴', image: 'images/halls/gyeonggi-seongnam-4.jpg', imageCredit: 'Pexels · 정규송 Nui MALAMA', phone: '031-709-8094', phoneSource: 'http://www.ayeondang.com/' },
    ],
  },
  {
    id: 'gyeonggi-outdoor',
    title: '경기 야외·가든 웨딩',
    note: '경기관광공사가 소개한 도내 결혼식 명소예요.',
    items: [
      { name: '퍼스트가든', area: '파주', type: '가든 웨딩', desc: '테마정원이 있는 복합문화공간. 소규모부터 최대 500명까지, 실내홀(가우디움홀)도 있음', image: 'images/halls/gyeonggi-outdoor-1.jpg', imageCredit: 'Pexels · NUDE Nahum', phone: '031-957-6861', phoneSource: 'http://wedding.firstgarden.co.kr/' },
      { name: '라비돌호텔&리조트', area: '화성', type: '가든 웨딩', desc: '호텔과 연회장을 갖춘 가든 웨딩, 대규모 무료 주차', image: 'images/halls/gyeonggi-outdoor-2.jpg', imageCredit: 'Pexels · Emmanuel HENAFF', phone: '031-350-4809', phoneSource: 'https://ggtour.or.kr/recommend-travel/visit/aa1864aa-a8bc-4eec-b6cf-b83bbd1ee1f5' },
      { name: '프라움웨딩', area: '남양주', type: '하우스 웨딩', desc: '남한강 전망, 최대 400명. 야외 유리온실이 있어 우천 시에도 진행 가능', image: 'images/halls/gyeonggi-outdoor-3.jpg', imageCredit: 'Pexels · Matheus Bertelli', phone: '010-9562-7009', phoneSource: 'https://litt.ly/praum__wedding' },
      { name: '아델라한옥', area: '양평', type: '한옥 웨딩', desc: '전통혼례부터 퓨전 웨딩까지 가능한 한옥', image: 'images/halls/gyeonggi-outdoor-4.jpg', imageCredit: 'Pexels · Henry Acevedo', phone: '0507-1466-1909', phoneSource: 'https://ggtour.or.kr/recommend-travel/visit/aa1864aa-a8bc-4eec-b6cf-b83bbd1ee1f5' },
    ],
  },
  {
    id: 'gyeonggi-public',
    title: '수원시 공공예식장 "수원새빛뜰"',
    note: '수원시가 실속형 결혼식을 위해 운영하는 공공예식장이에요. 봄·가을에 하루 한 팀씩 운영한다고 안내돼 있어요.',
    items: [
      { name: '광교역사공원', area: '수원', type: '야외 공공예식장', image: 'images/halls/gyeonggi-public-1.jpg', imageCredit: 'Pexels · Alexander Mass', phone: '031-5191-2496', phoneSource: 'https://www.suwon.go.kr/web/www/forms/BD_receiptView.do?seqNo=2750' },
      { name: '수원박물관 야외무대', area: '수원', type: '야외 공공예식장', image: 'images/halls/gyeonggi-public-2.jpg', imageCredit: 'Pexels · Tolga Aslantürk', phone: '031-5191-2496', phoneSource: 'https://www.suwon.go.kr/web/www/forms/BD_receiptView.do?seqNo=2750' },
      { name: '일월수목원 방문자센터', area: '수원', type: '공공예식장', image: 'images/halls/gyeonggi-public-3.jpg', imageCredit: 'Pexels · Emre Topdaş', phone: '031-5191-2496', phoneSource: 'https://www.suwon.go.kr/web/www/forms/BD_receiptView.do?seqNo=2750' },
      { name: '수원전통문화관 안마당', area: '수원', type: '야외 공공예식장', image: 'images/halls/gyeonggi-public-4.jpg', imageCredit: 'Pexels · MH Jeong', phone: '031-5191-2496', phoneSource: 'https://www.suwon.go.kr/web/www/forms/BD_receiptView.do?seqNo=2750' },
    ],
  },

  {
    id: 'gyeonggi-goyang',
    rated: true,
    title: '경기 고양·일산',
    note: '다이렉트결혼준비 카페·공개 블로그 후기에서 자주 언급되는 일산 웨딩홀이에요.',
    items: [
      { name: '웨스턴빌리프', area: '고양 일산', type: '채플·가든 하우스', desc: '카페 투어 후기에서 일산 인기 홀로 꼽히는 9층 단독홀(200석). 120분 간격으로 운영하고 계절 생화로 홀을 꾸며요', light: '밝은 홀', image: 'images/halls/gyeonggi-goyang-1.jpg', imageCredit: 'Pexels · Alexander Mass', phone: '031-815-8588', phoneSource: 'https://westernbelief.kr/' },
      { name: '더테라스 웨딩&파티', area: '고양 일산 백석', type: '루프탑·야외 웨딩', desc: '카페에서 야외웨딩 후보로 자주 언급되는 루프탑 가든 베뉴. 4~6월·9~10월은 야외, 그 밖의 달은 테라스가 보이는 실내에서 예식을 올려요', image: 'images/halls/gyeonggi-goyang-2.jpg', imageCredit: 'Pexels · Samet Tecimen', phone: '031-905-1001', phoneSource: 'http://www.theterrace.co/' },
      { name: '엠시티웨딩컨벤션', area: '고양 일산 장항', type: '컨벤션', desc: '카페 웨딩홀 목록에 오른 일산 단독 웨딩홀. 한상차림 연회와 높은 층고로 소개돼요', image: 'images/halls/gyeonggi-goyang-3.jpg', imageCredit: 'Pexels · Steven Van Elk' },
    ],
  },
  {
    id: 'gyeonggi-yongin',
    rated: true,
    title: '경기 용인',
    note: '다이렉트결혼준비가 공개한 "용인 대표 웨딩홀 TOP 5"와 카페 후기에서 확인한 곳이에요.',
    items: [
      { name: '아이티컨벤션', area: '용인 기흥', type: '컨벤션', desc: '다이렉트결혼준비 "용인 대표 웨딩홀 TOP 5"에 첫 번째로 소개된 대형 컨벤션. 아모르홀·그레이스홀 두 개 홀 운영', image: 'images/halls/gyeonggi-yongin-1.jpg', imageCredit: 'Pexels · Jonathan Borba', phone: '031-255-7000', phoneSource: 'http://www.itconvention.co.kr/' },
      { name: '페이지웨딩&파티', area: '용인 처인', type: '가든·하우스 웨딩', desc: '같은 글에서 하우스웨딩으로 소개된 곳. 모던홀·클래식홀·가든홀 세 개 홀과 야외 예식 공간이 있어요', image: 'images/halls/gyeonggi-yongin-2.jpg', imageCredit: 'Pexels · Qodak. stx', phone: '031-338-9611', phoneSource: 'https://www.pagewedding.com/' },
      { name: 'ICT밸리컨벤션', area: '용인 기흥', type: '컨벤션', desc: '같은 글에서 LED 대형 스크린과 1,300대 주차로 소개된 컨벤션. 기흥역과 가까워요', image: 'images/halls/gyeonggi-yongin-3.jpg', imageCredit: 'Pexels · Matheus Bertelli', phone: '031-630-3600', phoneSource: 'https://www.ictconvention.co.kr/' },
      { name: '누에바파밀리아', area: '용인 수지', type: '하우스 가든 웨딩', desc: '같은 글에서 가든웨딩으로 소개된 단독 하우스 베뉴. 자연광과 단독홀, 바비큐 옵션이 있어요', light: '밝은 홀', image: 'images/halls/gyeonggi-yongin-4.jpg', imageCredit: 'Pexels · Brian Phetmeuangmay', phone: '031-266-7772', phoneSource: 'https://nuevafamilia.co.kr/' },
    ],
  },
  {
    id: 'gyeonggi-anyang',
    rated: true,
    title: '경기 안양·평촌',
    note: '다이렉트결혼준비 카페 후기에서 안양·평촌 후보로 자주 오르는 곳이에요.',
    items: [
      { name: '더파티움 안양', area: '안양 평촌', type: '하이엔드 웨딩홀', desc: '카페 후기에서 안양 인기 홀로 자주 언급되는 곳. 밝은 라포레홀과 어두운 브리에홀이 있고 평촌역 도보 2분이에요', light: '밝은 홀·어두운 홀', image: 'images/halls/gyeonggi-anyang-1.jpg', imageCredit: 'Pexels · Brian Phetmeuangmay', phone: '031-731-5000', phoneSource: 'https://thepartyumanyang.com/' },
      { name: '빌라드지디 안양', area: '안양', type: '하우스 웨딩', desc: '카페 후기에서 안양 후보로 오르는 빌라드지디 지점. 갤러리아홀·크리스탈캐슬홀 두 개 홀을 운영해요', image: 'images/halls/gyeonggi-anyang-2.jpg', imageCredit: 'Pexels · Josh Withers', phone: '031-382-3838', phoneSource: 'http://anyangvilladegd.com/' },
    ],
  },
  {
    id: 'gyeonggi-bucheon',
    rated: true,
    title: '경기 부천',
    note: '다이렉트결혼준비가 공개한 "부천 웨딩홀 3대장" 글에서 확인한 곳이에요.',
    items: [
      { name: 'MJ컨벤션', area: '부천 소사', type: '컨벤션', desc: '다이렉트결혼준비 "부천 웨딩홀 3대장" 중 한 곳(부천 MJ컨벤션). 모던한 인테리어와 큰 연회장, 조명 연출로 소개돼요', image: 'images/halls/gyeonggi-bucheon-1.jpg', imageCredit: 'Pexels · Masood Aslami', phone: '032-347-5500', phoneSource: 'https://mjcon.co.kr/' },
      { name: '라비에벨 컨벤션', area: '부천 상동', type: '컨벤션', desc: '같은 글의 3대장 중 한 곳. 14m 천장고 오페라홀 단독홀과 별빛 연출이 특징이에요', light: '어두운 홀', image: 'images/halls/gyeonggi-bucheon-2.jpg', imageCredit: 'Pexels · Matheus Bertelli', phone: '032-325-2000', phoneSource: 'https://www.lbwedding.co.kr/' },
      { name: '소풍컨벤션', area: '부천 상동', type: '대형 컨벤션', desc: '같은 글의 3대장 중 한 곳. 11m 천장고 베일리홀과 라온제나홀을 운영하고 상동역과 가까워요', light: '밝은 홀', image: 'images/halls/gyeonggi-bucheon-3.jpg', imageCredit: 'Pexels · Connor Scott McManus', phone: '032-624-7777', phoneSource: 'https://sopoongwedding.co.kr/' },
    ],
  },
];

// 스드메 세부 탭 (주소: wedding/sdm/{id}/)
export const sdmParts = [
  { id: 'studio', label: '스튜디오 촬영' },
  { id: 'dress', label: '드레스' },
  { id: 'makeup', label: '메이크업' },
  { id: 'snap', label: '스냅 촬영' },
] as const;

export const sdmGroups: Group[] = [
  {
    id: 'studio',
    title: '스튜디오 촬영',
    note: '다이렉트결혼준비가 2026년 6~7월 실제 계약 데이터를 기준으로 발표한 BEST 목록에 오른 곳이에요.',
    items: [
      { name: '루미에스튜디오' }, { name: '메리드하우스' }, { name: '어바웃제인' }, { name: '에밀리스튜디오' },
      { name: '피아 스튜디오' }, { name: '더청담 스튜디오' }, { name: '더브라이드' }, { name: '가을스튜디오' }, { name: '어반스튜디오' },
    ].map((p) => ({ ...p, type: '웨딩 스튜디오' })),
  },
  {
    id: 'dress',
    title: '드레스',
    note: '다이렉트결혼준비가 발표한 BEST 목록의 드레스 부문(BEST 13)에 오른 곳이에요. 상담 전화는 업체 공식 홈페이지·공식 채널에 적힌 번호만 넣었어요.',
    items: [
      { name: '메라키웨딩', type: '웨딩드레스' },
      {
        name: '모니카블랑쉬',
        type: '웨딩드레스',
        desc: '같은 BEST 13곳. 청담에서 수입·자체 제작 드레스를 함께 대여하는 샵이에요.',
        phone: '02-3445-3444',
        phoneSource: 'https://www.monicablanche.com/',
      },
      {
        name: '제이스포사',
        type: '웨딩드레스',
        desc: '같은 BEST 13곳. 자체 제작·수입 드레스를 함께 갖추고 클래식한 디자인에 화려한 비즈를 더한 드레스가 많은 샵이에요.',
        phone: '02-542-0803',
        phoneSource: 'http://www.eweddingfair.co.kr/brand/page/jsposa',
      },
      {
        name: '위드브라이드',
        type: '웨딩드레스',
        desc: '같은 BEST 13곳. 디자인과 제작을 직접 하는 자체 제작 샵으로, 손으로 다는 비즈 장식과 체형에 맞춘 추천이 강점이에요.',
        phone: '02-543-7311',
        phoneSource: 'https://www.instagram.com/with_bride',
      },
      {
        name: '브라이드벨라',
        type: '웨딩드레스',
        desc: '같은 BEST 13곳. 수입드레스와 자체 디자인을 함께 선보이는 멀티샵으로 사이즈 선택 폭이 넓어요.',
        phone: '02-546-0391',
        phoneSource: 'https://blog.naver.com/jk925130',
      },
      {
        name: '케이트린',
        type: '웨딩드레스',
        desc: '같은 BEST 13곳. 뉴욕 웨딩 컬렉션에서 고른 수입 드레스와 자체 제작 드레스를 함께 선보이는 편집샵이에요.',
        phone: '02-511-2504',
        phoneSource: 'http://www.katelynn.co.kr/',
      },
      {
        name: '셀레네웨딩',
        type: '웨딩드레스',
        desc: '같은 BEST 13곳. 자체 제작 드레스를 중심으로 고급 소재의 장점과 라인을 살린 드레스를 선보여요.',
        phone: '02-514-1690',
        phoneSource: 'https://selenewedding.creatorlink.net/',
      },
    ],
  },
  {
    id: 'makeup',
    title: '메이크업',
    note: '같은 BEST 목록의 메이크업 부문(BEST 8)이에요.',
    items: [
      { name: '겐그레아' }, { name: '로나' }, { name: '메이븐' }, { name: '앤드뮤' },
      { name: '제이와이' }, { name: '치치라보' }, { name: '헤움' }, { name: '히엘' },
    ].map((p) => ({ ...p, type: '웨딩 메이크업' })),
  },
  {
    id: 'snap',
    title: '스냅 촬영',
    note: '다이렉트결혼준비 공식 BEST·추천 목록과 공개 기사에서 확인된 곳이에요. 상담 전화는 업체 공식 홈페이지에 적힌 번호만 넣었어요.',
    items: [
      {
        name: '바이모먼트',
        type: '본식 스냅',
        desc: '다이렉트결혼준비 26년 7월 본식스냅 BEST 3곳에 포함. 밝고 깔끔한 색감으로 신부대기실부터 예식 흐름을 담는 본식스냅·본식영상 업체예요.',
        phone: '010-2309-0682',
        phoneSource: 'https://xn--s22bths1b26zcwn.com/',
      },
      {
        name: '리엘로 스냅',
        type: '본식 스냅',
        desc: '같은 BEST 3곳. 화이트톤 색감에 원본 전체를 전달하는 본식스냅·본식 DVD 스튜디오예요.',
        phone: '010-5865-6468',
        phoneSource: 'https://rielo.co.kr/',
      },
      {
        name: '사계절스튜디오',
        type: '본식 스냅',
        desc: '같은 BEST 3곳. 서울·수도권 호텔·컨벤션·채플 홀의 조명과 동선을 아는 본식스냅·원판·본식영상 전문 스튜디오예요.',
        phone: '02-543-2731',
        phoneSource: 'http://www.xn--989ar1nm3jw2bb0g58cwv0a.kr/',
      },
      {
        name: '까미유스냅',
        type: '본식 스냅',
        desc: '다이렉트결혼준비 웨딩스냅 상담·견적 목록에 오른 강남 본식스냅 업체. 메인 작가 1인이 신부대기실부터 예식 끝까지 찍고 앨범 페이지 수로 상품을 나눠요.',
        phone: '02-6013-2200',
        phoneSource: 'http://weddingsnap.kr/',
      },
      {
        name: '소호스튜디오',
        type: '본식 스냅',
        desc: '같은 견적 목록에 오른 본식스냅 업체. 신부대기실부터 피로연 인사·폐백까지 찍고 기념 원판 앨범을 함께 만드는 상품을 내요.',
        phone: '02-514-7315',
        phoneSource: 'http://sohostudio.co.kr/',
      },
      {
        name: '언아더데이',
        type: '본식 스냅',
        desc: '같은 목록에 오른 서울 중구 본식스냅 업체. 본식스냅과 원판을 90p 합본 앨범으로 묶는 상품이 대표적이에요.',
        phone: '02-542-1877',
        phoneSource: 'http://an-otherday.com/',
      },
      {
        name: '라뮤즈스튜디오',
        type: '야외 스냅',
        desc: '다이렉트결혼준비가 서울·근교 야외 스냅 업체 5곳으로 소개한 곳. 경기 남양주 물의정원과 능내역을 배경으로 그리너리한 야외 스냅을 찍어요.',
      },
      {
        name: '프롬딜라이트',
        type: '야외 스냅',
        desc: '모카(MOCA)가 서울 웨딩 스튜디오·스냅 추천 10팀으로 소개한 부부 작가 팀. 야외스냅과 본식스냅을 함께 하고 한강·바다·숲 코스를 짜 줘요.',
      },
      {
        name: '사뭇',
        type: '야외 스냅',
        desc: '모카 추천 10팀과 만삭 스냅 추천 기사에 함께 소개된 서울 기반 스냅 작가. 노을공원·한강 같은 서울 야외와 제주에서 디지털·필름을 함께 찍어요.',
      },
    ],
  },
];
// 스드메 업체 카드 분위기 예시 사진(Pexels). 사진 한 장은 사이트 전체에서 한 곳에만 써요(중복 금지, scripts/check-images.mjs가 빌드 때 검사).
// 사진이 모자란 업체는 사진 없이 글 카드로 보여요. 업체 실제 사진이 아니라는 배지가 자동으로 나와요
const sdmPhotos: Record<string, string[]> = {
  studio: ['images/vendors/sdm-studio-1.jpg', 'images/vendors/sdm-studio-2.jpg'],
  dress: ['images/vendors/sdm-dress-1.jpg', 'images/vendors/sdm-dress-2.jpg'],
  makeup: ['images/vendors/sdm-makeup-1.jpg', 'images/vendors/sdm-makeup-2.jpg'],
  snap: ['images/vendors/sdm-snap-1.jpg'],
};
for (const g of sdmGroups) {
  const list = sdmPhotos[g.id] ?? [];
  g.items.forEach((p, i) => { if (!p.image && list[i]) p.image = list[i]; });
}


// 답례품 업체: 공식 몰·공식 홈페이지나 공개 자료로 확인된 곳만 넣어요 (주소: wedding/gift/ 의 각 칸)
export const giftGroups: Group[] = [
  { id: 'rice-cake', title: '떡·한과', note: '답례떡, 한과 세트를 맞춤 포장해 주는 곳이에요.', items: [] },
  { id: 'towel', title: '수건', note: '이름·날짜 자수나 맞춤 띠지를 넣어 주는 수건 업체예요.', items: [] },
  { id: 'coffee-tea', title: '커피·차', note: '드립백 커피, 티백 세트를 답례용으로 포장해 주는 곳이에요.', items: [] },
  { id: 'honey-health', title: '꿀·건강식품', note: '꿀스틱, 견과, 홍삼 등 건강식품 답례품이에요.', items: [] },
  { id: 'living', title: '생활용품', note: '핸드워시, 디퓨저, 캔들 같은 생활용품 답례품이에요.', items: [] },
];

// 예복·옷대여: 신랑 예복(맞춤·대여), 혼주 정장 대여 (공식 사이트·공식 인스타로 확인된 곳만)
// 상담 전화는 공식 홈페이지·공식 인스타·지도 등록정보에 적힌 번호만 넣고, 출처를 phoneSource 에 적어요
export const suitGroups: Group[] = [
  {
    id: 'luxury',
    title: '명품·맞춤 예복',
    note: '수입 원단·브랜드 맞춤 예복을 하는 곳이에요. 상담 전화는 공식 홈페이지에 적힌 번호만 넣었어요.',
    items: [
      {
        name: '아르니스',
        area: '강남 논현',
        type: '비스포크 맞춤',
        desc: '비스포크 맞춤 예복과 턱시도 대여를 함께 하는 테일러샵이에요. 상담에서 원단과 디자인을 고르고 가봉으로 핏을 잡아요. 맞춤 고객에게 촬영·본식용 대여복과 소품을 함께 맞춰 줘요.',
        phone: '02-542-3721',
        phoneSource: 'http://arnys.kr/contact',
        site: 'http://arnys.kr/',
      },
      {
        name: '레리치',
        area: '용산 남산',
        type: '비스포크 맞춤',
        desc: '나폴리탄 수트의 원형인 스콜라 누오바 기법으로 짓는 맞춤 하우스예요. 공방 장인이 재단·봉제·마감을 직접 하고, 한 달에 만드는 수량이 적어 상담 일정을 미리 잡아야 해요.',
        phone: '02-549-5356',
        phoneSource: 'https://lerici.co/pages/about',
        site: 'https://lerici.co/',
      },
      {
        name: '헤리츠 테일러',
        area: '강남 청담',
        type: '맞춤·대여',
        desc: '압구정로72길 건물 2층 맞춤센터와 지하 1층 렌탈센터로 공간이 나뉘어 있어요. 맞춤은 원단 선택부터 가봉까지, 대여는 준비된 수트를 직접 입어 보고 비교해요.',
        phone: '02-511-9876',
        phoneSource: 'https://heritztailor.com/',
        site: 'https://heritztailor.com/',
      },
      {
        name: '루네디',
        area: '강남 청담',
        type: '비스포크·대여',
        desc: '도산대로49길의 남성 비스포크 테일러숍이에요. 한 사람을 위한 패턴과 가봉으로 맞추고, 웨딩·행사용 프리미엄 턱시도 대여 라인도 운영해요.',
        phone: '070-4095-1550',
        phoneSource: 'https://lunedibespoke.com/',
        site: 'https://lunedibespoke.com/',
      },
      {
        name: '제냐 (에르메네질도 제냐)',
        area: '압구정 현대백화점',
        type: '명품 브랜드',
        desc: '이탈리아 명품 브랜드 제냐의 현대백화점 압구정본점 4층 부티크예요. 수트·턱시도와 액세서리를 매장에서 보고 상담할 수 있어요.',
        phone: '02-3438-6215',
        phoneSource: 'https://www.zegna.com/kr-ko/store-locator/store-detail/south-korea/seoul/hyundai-main-dept-4f-165-apgujeong-ro-gangnam-gu-seoul.K18/',
        site: 'https://www.zegna.com/kr-ko/',
      },
    ],
  },
  {
    id: 'cheongdam',
    title: '청담 예복',
    note: '청담·압구정의 예복 맞춤·대여 샵이에요. 상담 전화는 공식 홈페이지·공식 인스타·지도 등록정보에 적힌 번호만 넣었어요.',
    items: [
      {
        name: '브리튼청담',
        area: '강남 청담',
        type: '맞춤·대여',
        desc: '영국 원단을 중심으로 나폴리 스타일로 짓는 청담 비스포크 샵이에요. 본식 맞춤 수트와 웨딩 촬영 대여복·턱시도 대여를 함께 해요.',
        phone: '02-544-4710',
        phoneSource: 'https://britaincheongdam.com/',
        site: 'https://britaincheongdam.com/',
      },
      {
        name: '보헨 수트 & 턱시도 청담',
        area: '강남 청담',
        type: '맞춤·대여',
        desc: '삼성로133길 노블레스타워 지하 2층의 비스포크 수트·턱시도 하우스예요. 맞춤과 렌탈을 함께 운영해요.',
        phone: '02-515-3675',
        phoneSource: 'https://www.bohen.co.kr/',
        site: 'https://www.bohen.co.kr/',
      },
      {
        name: '더플랜청담',
        area: '강남 청담',
        type: '턱시도 대여·맞춤',
        desc: '1995년부터 이어온 청담 포멀웨어 샵이에요. 신랑 예복·웨딩 턱시도 대여와 맞춤을 함께 하고, 예약제 프라이빗 피팅룸을 운영해요.',
        phone: '02-482-2764',
        phoneSource: 'https://theplan-tailor.co.kr/',
        site: 'https://theplan-tailor.co.kr/',
      },
      {
        name: '아틀레 청담본점',
        area: '강남 청담',
        type: '맞춤 예복',
        desc: '도산대로70길에 본점을 둔 맞춤정장 브랜드예요. 자체 제작 방식으로 예복·수트를 맞추고, 렌탈·스튜디오 샘플 라인도 운영해요.',
        phone: '02-515-1777',
        phoneSource: 'http://www.atle.co.kr/',
        site: 'http://www.atle.co.kr/',
      },
      {
        name: '리로카 옴므',
        area: '강남 압구정',
        type: '맞춤·대여',
        desc: '압구정로79길의 청담 비스포크 남성 예복 브랜드예요. 신랑 맞춤예복과 턱시도 대여를 함께 하고 커플 프로필·파티 예복 상담도 해요.',
        phone: '0507-1417-1654',
        phoneSource: 'https://maps.google.com/?cid=16951588026444887266',
        site: 'https://www.instagram.com/leeroca_homme',
      },
    ],
  },
  {
    id: 'jongno',
    title: '종로·도심 대여',
    note: '종로·도심의 정장·턱시도 대여 샵이에요. 맞춤과 대여를 함께 하는 곳이 많고, 상담 전화는 공식 홈페이지·지도 등록정보에 적힌 번호만 넣었어요.',
    items: [
      {
        name: '아티플로 종로본점',
        area: '종로3가',
        type: '맞춤·대여',
        desc: '종로3가역 15번 출구 근처 종로 122 3~4층 매장이에요. 맞춤예복·혼주정장과 턱시도 대여를 함께 해요.',
        phone: '02-2285-2862',
        phoneSource: 'https://maps.google.com/?cid=4995625430056068835',
        site: 'http://artiflo.kr/',
      },
      {
        name: '아르마리오 종로점',
        area: '종로3가',
        type: '맞춤·대여',
        desc: '종로3가역 1번 출구에서 141m, 종로 109 2층 매장이에요. 맞춤정장·예복과 예복대여, 혼주정장을 함께 하고 원단별 가격을 홈페이지에 공개해요.',
        phone: '02-743-3123',
        phoneSource: 'https://armario.co.kr/',
        site: 'https://armario.co.kr/',
      },
      {
        name: '알라모다 종로점',
        area: '종로3가',
        type: '대여·맞춤',
        desc: '종로 115 7층에 있는 신랑 예복 대여·맞춤 테일러샵이에요. 스튜디오 촬영용 예복 대여와 맞춤정장 상담을 함께 해요.',
        phone: '02-766-4285',
        phoneSource: 'https://maps.google.com/?cid=8697050674759025873',
        site: 'https://www.instagram.com/alamoda.suit',
      },
      {
        name: '루쏘소 종로직영점',
        area: '종로 연건동',
        type: '맞춤·대여',
        desc: '율곡로 197 1층의 직영점이에요. 맞춤예복과 대여복을 함께 준비하고 대여복 픽업·반납 일정을 안내해요.',
        phone: '02-741-4270',
        phoneSource: 'https://maps.google.com/?cid=5284659513361132558',
        site: 'https://www.lussoso.com/',
      },
      {
        name: '포튼가먼트 종로점',
        area: '종로3가',
        type: '맞춤·대여',
        desc: '전국 지점을 둔 맞춤정장 브랜드의 종로점이에요. 자체 작업실에서 제작하고 지점 어디서든 A/S를 받을 수 있다고 안내해요.',
        phone: '02-765-8514',
        phoneSource: 'https://maps.google.com/?cid=15988385645026976614',
        site: 'http://fottongarment.co.kr/',
      },
    ],
  },
];

// 웨딩링
export const ringGroups: Group[] = [
  {
    id: 'luxury',
    title: '명품 브랜드',
    note: '백화점·브랜드 부티크에서 웨딩링 컬렉션을 파는 해외 주얼리 브랜드예요. 가격은 모델·사이즈·시기마다 달라 매장에서 확인하세요.',
    items: [
      { name: '까르띠에', type: '명품 주얼리', desc: '러브, 트리니티 같은 대표 라인을 웨딩링으로 많이 찾아요', online: true, site: 'https://www.cartier.com', estimate: { amount: 2880000, per: 'total', how: '1895 웨딩 밴드 옐로우 골드 2.5mm 1개 144만 원 × 2개', source: '까르띠에 공식 사이트', at: '2026', min: true } },
      { name: '티파니앤코', type: '명품 주얼리', desc: '밀그레인·티파니 트루 등 웨딩 밴드 컬렉션이 있어요', online: true, site: 'https://www.tiffany.com', estimate: { amount: 3400000, per: 'total', how: '웨딩 밴드 1개 100만 원대 후반부터(약 170만 원) × 2개', source: '웨딩 가이드 기사', at: '2026', min: true } },
      { name: '불가리', type: '명품 주얼리', desc: '비제로원 라인을 커플링·웨딩링으로 많이 골라요', online: true, site: 'https://www.bulgari.com', estimate: { amount: 7820000, per: 'total', how: '비제로원 링 로즈 골드 1개 391만 원 × 2개', source: '불가리 공식 사이트', at: '2026', min: true } },
      { name: '쇼메', type: '명품 주얼리', desc: '조세핀 등 브라이덜 컬렉션을 운영해요', online: true, site: 'https://www.chaumet.com', estimate: { amount: 1600000, per: 'total', how: '리앙·졸리아 라인 1개 약 80만 원부터 × 2개', source: '명품 웨딩링 가격 정리 글', at: '2026', min: true } },
      { name: '부쉐론', type: '명품 주얼리', desc: '콰트로 라인을 웨딩링으로 많이 찾아요', online: true, site: 'https://www.boucheron.com', estimate: { amount: 8140000, per: 'total', how: '콰트로 밴드 1개 약 407만 원 × 2개', source: '명품 웨딩링 가격 정리 글', at: '2026', min: true } },
      { name: '반클리프 아펠', type: '명품 주얼리', desc: '웨딩 밴드와 브라이덜 링 컬렉션이 있어요', online: true, site: 'https://www.vancleefarpels.com', estimate: { amount: 4000000, per: 'total', how: '웨딩 밴드 1개 약 200만 원부터 × 2개', source: '명품 웨딩링 가격 정리 글', at: '2026', min: true } },
    ],
  },
  {
    id: 'cheongdam',
    title: '청담 주얼리',
    note: '청담·압구정의 웨딩 주얼리 브랜드·공방이에요. 디자인 맞춤이 많고, 상담 전화는 공식 홈페이지나 지도 등록정보에 적힌 번호만 넣었어요.',
    items: [
      {
        name: '민준주얼리 청담본점',
        area: '강남 청담',
        type: '웨딩밴드 커스터마이징',
        desc: '청담동 12-15 1·2층 매장이에요. 웨딩밴드의 컬러·질감·폭·스톤 세팅·각인을 골라 주문 제작하고, 다이아몬드 감정서와 평생 보증 서비스를 안내해요.',
        phone: '02-6081-3333',
        phoneSource: 'https://www.minjunjewelry.com/',
        site: 'https://www.minjunjewelry.com/',
      },
      {
        name: '다니엘K 주얼리',
        area: '강남 청담',
        type: '브라이덜 주얼리',
        desc: '청담동 7-3 2층의 핸드메이드 브라이덜 주얼리 브랜드예요. 웨딩밴드와 프로포즈링을 디자인해 직접 제작하고, 월요일은 휴무예요.',
        phone: '02-517-7577',
        phoneSource: 'https://www.daniellk.com/',
        site: 'https://www.daniellk.com/',
      },
      {
        name: '오르시아',
        area: '강남 삼성동',
        type: '웨딩밴드·예물',
        desc: '청담하우스 단일 매장에서 쇼룸·디자인 연구소·오픈 공방을 함께 운영해요. 1974년 종로의 반지 공방에서 시작한 브랜드로, 웨딩밴드 전 제품을 고객에 맞춰 제작해요.',
        phone: '02-542-6344',
        phoneSource: 'https://www.orsia.co.kr/',
        site: 'https://www.orsia.co.kr/',
      },
      {
        name: '쥬드주얼리 청담본점',
        area: '강남 청담',
        type: '예물·웨딩링',
        desc: '1989년부터 청담에서 예물을 해 온 브랜드예요. 자체 공방에서 핸드메이드로 웨딩링을 제작하고 1:1 상담으로 디자인을 골라요.',
        phone: '02-541-0955',
        phoneSource: 'https://maps.google.com/?cid=13810995586180684400',
        site: 'http://www.jewde.com/',
      },
      {
        name: '아크레도 청담 플래그십스토어',
        area: '강남 청담',
        type: '커스터마이징 웨딩밴드',
        desc: '2026년 8월 청담 명품거리에 문을 연 독일 커스터마이징 주얼리 브랜드의 6층 단독 매장이에요. 디자인·컬러·다이아몬드·각인을 직접 골라 주문해요.',
        phone: '02-517-6211',
        phoneSource: 'https://www.acredokorea.com/stores/cheongdam/',
        site: 'https://www.acredokorea.com/stores/cheongdam/',
      },
    ],
  },
  {
    id: 'jongno',
    title: '종로 귀금속',
    note: '종로 귀금속 거리의 웨딩링 매장이에요. 같은 디자인도 금 시세에 따라 가격이 바뀌고, 상담 전화는 공식 홈페이지나 지도 등록정보에 적힌 번호만 넣었어요.',
    items: [
      {
        name: '일리아스 주얼리',
        area: '종로5가 효성주얼리시티',
        type: '웨딩밴드·예물',
        desc: '효성주얼리시티 지하 2층 매장이에요. 웨딩밴드와 프로포즈링을 1:1 상담으로 고르고, 매장 방문은 예약제로 운영해요.',
        phone: '02-3448-8080',
        phoneSource: 'https://ilias.co.kr/',
        site: 'https://ilias.co.kr/',
      },
      {
        name: '원골드',
        area: '종로3가',
        type: '커플링 정찰제',
        desc: '홈페이지에 제품별 금 중량과 가격을 공개하는 정찰제 매장이에요. 14K·18K 커플링을 예약 방문으로 상담하고, 수요일은 휴무예요.',
        phone: '02-763-1074',
        phoneSource: 'https://maps.google.com/?cid=869309042865068679',
        site: 'https://www.onegold.co.kr/',
      },
      {
        name: 'G1다이아몬드',
        area: '종로3가·효성주얼리시티',
        type: '다이아몬드·예물',
        desc: '종로3가 단독매장과 효성주얼리시티점 두 곳을 운영해요. 자체 디자인 공장에서 주문제작하고 평생 A/S를 안내해요.',
        phone: '02-744-6476',
        phoneSource: 'http://g1diamond.co.kr/',
        site: 'http://g1diamond.co.kr/',
      },
      {
        name: '존폴쥬얼리',
        area: '종로3가 쥬얼리타운',
        type: '다이아몬드·웨딩밴드',
        desc: '3대째 이어온 종로 다이아몬드 전문 브랜드예요. 다이아몬드를 직접 수입해 웨딩밴드·프로포즈링을 제작하고, 종로점과 청담점을 함께 운영해요.',
        phone: '1661-5683',
        phoneSource: 'https://maps.google.com/?cid=408958327662190919',
        site: 'http://www.johnpaul.co.kr/',
      },
      {
        name: '밀알쥬얼리',
        area: '종로3가 우수귀금속상가',
        type: '웨딩링·예물',
        desc: '종로우수귀금속상가 2층의 결혼예물 전문점이에요. 자체 공방에서 주문 반지를 제작하고 방문 상담을 예약으로 받아요.',
        phone: '02-2278-1677',
        phoneSource: 'http://www.gem2u.com/',
        site: 'http://www.gem2u.com/',
      },
    ],
  },
];

export const hanbokGroups: Group[] = [
  {
    id: 'hanbok',
    title: '혼주한복 대여·맞춤',
    items: [
      { name: '베틀한복', type: '대여·맞춤', desc: '지점이 여러 곳(강남, 영등포, 분당 판교, 수원, 안양평촌 등)이라 지점 간 대여·반납이 가능하다는 후기가 있음' },
      { name: '테힐라한복', type: '대여·맞춤', desc: '전국 16개 지점, 자체 제작 본견 원단으로 혼주·신부 한복을 맞춤·대여' },
      { name: '새미한복', area: '대구 본점, 서울 송파 직영점', type: '맞춤', desc: '20년 넘게 운영, 천연염색과 손누비 전문' },
    ],
  },
];
// 혼주한복 업체: 한복 분위기 사진을 업체마다 한 장씩(돌려 쓰지 않아요)
const hanbokPhotos = ['images/vendors/hanbok-1.jpg', 'images/vendors/hanbok-2.jpg', 'images/vendors/hanbok-3.jpg'];
for (const g of hanbokGroups) g.items.forEach((p, i) => { if (!p.image && hanbokPhotos[i]) p.image = hanbokPhotos[i]; });

export interface HallEntry { slug: string; group: Group; place: Place }

// 결혼식장 상세 페이지 주소용 목록 (예: seoul-gangnam-1)
export function allHalls(): HallEntry[] {
  return hallGroups.flatMap((group) =>
    group.items.map((place, i) => ({ slug: `${group.id}-${i + 1}`, group, place })),
  );
}

export function mapLink(name: string) {
  return 'https://map.naver.com/p/search/' + encodeURIComponent(name);
}

// 예상 비용 (한국소비자원 참가격 결혼서비스 집계를 인용한 2026년 언론 보도 기준)
// 조사 시점과 표본에 따라 수치가 조금씩 달라요. 새 발표가 나오면 여기만 고치면 돼요.
export const costSource = '한국소비자원 참가격 결혼서비스 집계(2026년 언론 보도 기준)';

export const hallCost = {
  rows: [
    { label: '서울 강남 결혼서비스 평균 계약금액', value: '약 3,419만 원', sub: '2026년 8월 기준, 이 중 식비 약 2,048만 원' },
    { label: '서울 강남 외 지역', value: '약 2,892만 원', sub: '식장 + 스드메 합계' },
    { label: '경기', value: '약 1,909만 원', sub: '식장 + 스드메 합계' },
    { label: '서울 1인당 식대 (중간값)', value: '약 8만 원', sub: '2026년 8월 기준' },
    { label: '서울 대관료 (중간값)', value: '약 630만 원', sub: '' },
    { label: '서울 최소 보증인원 (중간값)', value: '200명', sub: '' },
  ],
  example: '예상 계산 예시 (서울): 식대 8만 원 × 보증인원 200명 = 약 1,600만 원 + 대관료 약 630만 원 → 식장 비용만 약 2,200만 원대',
};

export const sdmCost = {
  rows: [
    { label: '스드메 패키지 (전국 중간값)', value: '약 292만 원', sub: '지역에 따라 약 222만~346만 원' },
    { label: '웨딩 사진 촬영', value: '약 129만 원', sub: '원본 파일을 더하면 약 163만 원 (2026년 11월 보도)' },
  ],
  example: '패키지 기본가 외에 원본 파일, 드레스 추가금, 헬퍼비 등이 붙을 수 있어요. 계약 전에 추가 비용 항목을 꼭 확인하세요.',
};
