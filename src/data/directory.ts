// 결혼 준비 업체 목록. 업체를 추가하거나 고칠 때 이 파일만 바꾸면 돼요.
// 가격은 적지 않아요. 대관료·식대·견적은 업체 상담으로 안내해요.
// desc 는 출처(아이웨딩, 다나와, 지역 언론, 업체 공식 소개 등)에서 확인한 특징만 적어요.

// 스냅 촬영 분류: 본식스냅 / 웨딩스냅 / 아이폰스냅 (업체 분류는 채워지는 대로 snapType 값을 넣어요)
export const snapTypes = [
  { id: 'ceremony', label: '본식스냅' },
  { id: 'wedding', label: '웨딩스냅' },
  { id: 'iphone', label: '아이폰스냅' },
] as const;
export type SnapTypeId = (typeof snapTypes)[number]['id'];

export interface Place {
  name: string;
  area?: string;
  type?: string;
  desc?: string;
  // 홀 분위기: 출처나 직접 방문으로 확인한 경우에만 적어요
  light?: string; // 밝은 홀 · 어두운 홀 · 야외 (여러 개면 · 로 이어요)
  // 식사 평점(5.0 만점, 소수점 한 자리). 실제 시식·후기 집계 등 근거가 있을 때만 적고 source 에 근거를 적어요
  meal?: { score: number; source: string };
  // 상세 정보: 공식 안내·직접 투어로 확인한 값만 적어요. 비워 두면 "상담 시 확인"으로 보여요
  facts?: Partial<Record<FactKey, string>>;
  factSource?: string;
  image?: string;
  // true 면 식장 공식 사진(사용 허락 받음). 비워 두면 "분위기 참고 사진"이라고 표시해요
  imageOfficial?: boolean;
  imageCredit?: string;
  // 식장 안의 세부 홀 이름 (공식 안내로 확인한 것만, 예: ['그랜드 볼룸'])
  halls?: string[];
  // 상담 예약 전화번호 (식장 공식 홈페이지 등에서 확인한 대표번호만)
  phone?: string;
  phoneSource?: string;
  // 공식 인스타그램 계정 아이디 (@ 없이, 업체 본인 계정으로 확인한 것만)
  insta?: string;
  // 공식 홈페이지·공식 몰 주소 (답례품 업체처럼 온라인 위주인 곳)
  site?: string;
  // 스냅 촬영 업체 분류 (본식스냅·웨딩스냅·아이폰스냅). 비워 두면 분류 필터의 '전체'에만 보여요
  snapType?: SnapTypeId;
  // true 면 매장 없이 온라인으로만 파는 곳이라 네이버 지도 링크를 숨겨요
  online?: boolean;
  // 예상 비용 계산에 쓰는 업체별 금액 (공식 안내나 후기에서 확인한 값만). per: person(1인당) / total(총액) / item(1개당)
  // 결혼식장 정가 (할인가 말고 정가). meal=1인 식대, rental=대관료(꽃장식 포함이면 how 에 적기), minGuests=최소 보증인원
  hallPrice?: { meal: number; rental: number; minGuests?: number; how?: string; source: string; url?: string; at: string };
  estimate?: { amount: number; per: 'person' | 'total' | 'item'; source: string; at: string; how?: string; min?: boolean };
}

// 결혼식장 상세 페이지에 보여 줄 항목 (순서대로 표시)
export const factLabels = {
  exclusive: '단독홀 여부',
  seats: '식사 공간 좌석',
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
    id: 'seoul',
    rated: true,
    title: '서울',
    items: [
      { name: '상록아트홀', insta: 'srarthall', light: '밝은 홀·어두운 홀', site: 'https://srwedding.co.kr/', area: '강남', type: '컨벤션', desc: '아이웨딩 강남/서초 지역 인기 웨딩홀 1위로 소개된 곳', phone: '02-564-5757', phoneSource: 'https://srwedding.co.kr/', hallPrice: { meal: 105000, rental: 10500000, minGuests: 250, how: '꽃장식 대관료 포함, 예식 간격 80분, 보증은 웨딩북 추천 인원 기준', source: '웨딩북 공개 정가', url: 'https://www.weddingbook.com/weddinghall/a0e5ef04-2668-11e6-93b9-0abe8d4f74d3', at: '2026-12' } },
      { name: '엘타워', insta: 'eltower_wedding', light: '어두운 홀', site: 'https://eltower.com/', area: '서초 양재', type: '대규모 컨벤션', desc: '대규모 호텔식 예식장으로 자주 소개되는 곳', phone: '02-526-8600', phoneSource: 'https://eltower.com/', hallPrice: { meal: 130000, rental: 11000000, minGuests: 250, how: '홀별 식대 13만~15만 원부터', source: '요즘웨딩 정가 안내', url: 'https://yozmwedding.co.kr/venue/?bmode=view&idx=150881960', at: '2026-12' } },
      { name: '하우스 오브 더 라움', site: 'https://houseoftheraum.co.kr/', area: '강남', type: '하우스 웨딩', desc: '하이엔드 하우스 웨딩으로 알려진 곳', phone: '02-6457-8100', phoneSource: 'https://houseoftheraum.co.kr/', hallPrice: { meal: 130000, rental: 15000000, minGuests: 200, how: '출처별 대관료 550만(꽃장식 별도)~1,500만 원', source: 'AppsKR 공개 정가', url: 'https://appskr.com/wedding-subway/hauseu-obeu-deo-raum-dda1', at: '2026-12' } },
      { name: '빌라드지디 수서', insta: 'villadegd_suseo', light: '밝은 홀', site: 'http://suseovilladegd.com/', area: '강남 수서', type: '하우스 웨딩', desc: '하우스 웨딩 대표 브랜드로 소개되는 빌라드지디의 지점', phone: '02-543-2555', phoneSource: 'http://suseovilladegd.com/WeddingReservation', hallPrice: { meal: 99000, rental: 20000000, minGuests: 250, how: '대관료 플라워세팅 포함 2,000만 원부터, 출처별 1,200만~2,000만 원, 토요일 보증 300명', source: '빌라드지디 수서 안내 페이지', url: 'https://bil.lpotal.com/', at: '2026-12' } },
      { name: '더채플앳대치', insta: 'thechapel_official', light: '밝은 홀·어두운 홀', site: 'https://www.thechapel.co.kr/home/index', area: '강남 대치', type: '채플 웨딩', desc: '아이웨딩 웨딩홀 랭킹에 오른 채플형 웨딩홀', phone: '02-554-1121', phoneSource: 'https://www.thechapel.co.kr/home/index', hallPrice: { meal: 96800, rental: 6600000, minGuests: 100, how: '보증 250명 기준 식대 122,100원·대관료 최대 1,232만 원, 음주류 별도', source: '한국소비자원 참가격', url: 'https://jinzzawedding.com/blog/hall-cost-thechapel-daechi-20261121', at: '2026-12' } },
      { name: '더채플앳논현', insta: 'thechapel_official', light: '밝은 홀·어두운 홀', site: 'https://www.thechapel.co.kr/home/index', area: '강남 논현', type: '채플 웨딩', desc: '아이웨딩 강남/서초 인기 웨딩홀 목록에 오른 곳', phone: '02-562-1121', phoneSource: 'https://www.thechapel.co.kr/home/index', hallPrice: { meal: 120000, rental: 12000000, minGuests: 250, how: '피크타임 보증 300명, 출처별 식대 6.38만(참가격)~13만 원', source: '신부야 견적 안내', url: 'https://test.sinbuya.com/product/details/9142', at: '2026-12' } },
      { name: '그랜드힐컨벤션', insta: 'grandhill_convention', light: '어두운 홀', site: 'https://www.grandhill.co.kr/', area: '강남', type: '컨벤션', desc: '강남 지역 컨벤션 웨딩홀로 자주 언급되는 곳', phone: '02-6964-7889', phoneSource: 'https://www.grandhill.co.kr/location', hallPrice: { meal: 99000, rental: 12000000, minGuests: 250, how: '식대 9.9만~13만 원, 대관료 꽃장식 포함 1,200만~1,600만 원부터', source: '다이렉트결혼준비 공개정보', url: 'https://app.notion.com/p/roomy-wedding-c816ec25206a83cea38b01a512f705a4', at: '2026-12' } },
      { name: '더컨벤션', light: '어두운 홀', site: 'https://banpo.theconvention.co.kr/', area: '반포·신사·잠실', type: '컨벤션', desc: '강남권에 여러 지점을 둔 컨벤션 웨딩홀(상담 번호는 반포점 기준)', phone: '02-6243-6000', phoneSource: 'https://banpo.theconvention.co.kr/', hallPrice: { meal: 120000, rental: 12000000, minGuests: 300, how: '반포점 기준, 꽃장식 대관료 포함, 보증은 웨딩북 추천 인원 기준', source: '웨딩북 공개 정가', url: 'https://www.weddingbook.com/weddinghall/dc222138-cd56-11ea-9bb0-0ab3aefe6e38', at: '2026-12' } },
      { name: 'JW 메리어트 호텔 서울', insta: 'jwmarriottseoul', site: 'https://www.marriott.com/ko/hotels/seljw-jw-marriott-hotel-seoul/weddings/', area: '서초 반포', type: '호텔 웨딩', desc: '그랜드 볼룸을 웨딩 공간으로 운영하는 호텔', halls: ['그랜드 볼룸'], phone: '02-6282-6692', phoneSource: 'https://modules.marriott.com/weddings/seljw-jw-marriott-hotel-seoul/weddings', hallPrice: { meal: 187000, rental: 0, minGuests: 300, how: '대관료 0원, 꽃장식 1,980만 원 별도, 보증은 웨딩북 추천 인원 기준', source: '웨딩북 공개 정가', url: 'https://www.weddingbook.com/weddinghall/f59e38a8-25a5-11e8-93b9-0abe8d4f74d3', at: '2026-12' } },
      { name: '아펠가모 반포', insta: 'apelgamo', site: 'https://apelgamo.com/home/wedding2', area: '서초 반포', type: '채플 웨딩', desc: '아펠가모 브랜드의 반포 지점, 고속터미널 인근', phone: '02-3431-0230', phoneSource: 'https://apelgamo.com/home/index', hallPrice: { meal: 100000, rental: 10000000, minGuests: 300, how: '꽃장식 대관료 포함, 예식 간격 90분, 보증은 웨딩북 추천 인원 기준', source: '웨딩북 공개 정가', url: 'https://www.weddingbook.com/weddinghall/90108185-0c57-11e6-93b9-0abe8d4f74d3', at: '2026-12' } },
      { name: '아펠가모 선릉', insta: 'apelgamo', site: 'https://apelgamo.com/home/wedding4', area: '강남 선릉', type: '채플 웨딩', desc: '아펠가모 브랜드의 선릉 지점, 테헤란로', phone: '02-2183-0230', phoneSource: 'https://apelgamo.com/home/index', hallPrice: { meal: 110000, rental: 11000000, minGuests: 250, how: '꽃장식 대관료 포함, 예식 간격 90분, 보증은 웨딩북 추천 인원 기준', source: '웨딩북 공개 정가', url: 'https://www.weddingbook.com/weddinghall/969bd4a0-8bbf-11e7-93b9-0abe8d4f74d3', at: '2026-12' } },
      { name: '아펠가모 잠실', insta: 'apelgamo', light: '어두운 홀', site: 'https://apelgamo.com/home/wedding1', area: '송파 잠실', type: '채플 웨딩', desc: '아펠가모 브랜드의 잠실 지점', phone: '02-2144-0230', phoneSource: 'https://apelgamo.com/home/index', hallPrice: { meal: 100000, rental: 10000000, minGuests: 300, how: '단독홀 300명, 꽃장식 대관료 포함, 보증은 웨딩북 안내 수용 인원 기준', source: '웨딩북 공개 정가', url: 'https://www.weddingbook.com/weddinghall/bc8e931c-2091-11e6-93b9-0abe8d4f74d3', at: '2026-12' } },
      { name: '더채플앳청담', insta: 'thechapel_official', site: 'https://thechapel.co.kr/home/wedding1', area: '강남 청담', type: '채플 웨딩', desc: '더채플 브랜드의 청담 지점, 채플홀·커티지홀 운영', phone: '02-421-1121', phoneSource: 'https://thechapel.co.kr/home/index', hallPrice: { meal: 110000, rental: 11000000, minGuests: 300, how: '커티지홀 26년 기준, 꽃장식 대관료 포함, 보증은 웨딩북 추천 인원 기준', source: '웨딩북 공개 정가', url: 'https://www.weddingbook.com/weddinghall/38376c92-f64d-11e5-b038-0afd0b3d84dd', at: '2026-12' } },
      { name: '노블발렌티 삼성', insta: 'noblevalenti_samsung', light: '밝은 홀', site: 'http://noblevalenti.co.kr/', area: '강남 삼성', type: '채플 웨딩', desc: '유럽 채플 분위기의 단독홀, 2시간 단독 예식 안내', phone: '02-540-0711', phoneSource: 'http://noblevalenti.co.kr/', facts: { exclusive: '단독홀 (2시간 단독 예식, 공식 안내)' }, factSource: '노블발렌티 삼성 공식 홈페이지', hallPrice: { meal: 110000, rental: 15000000, minGuests: 250, how: '꽃장식 대관료 포함, 예식 간격 120분, 보증은 웨딩북 추천 인원 기준', source: '웨딩북 공개 정가', url: 'https://www.weddingbook.com/weddinghall/4cd0c569-5e1f-11e7-93b9-0abe8d4f74d3', at: '2026-12' } },
      { name: '노블발렌티 대치', insta: 'noblevalenti_daechi', light: '밝은 홀·어두운 홀', site: 'http://noblevalentidaechi.co.kr/', area: '강남 대치', type: '채플 웨딩', desc: '유럽 대저택 콘셉트의 채플 웨딩홀, 삼성역 인근', phone: '02-539-0400', phoneSource: 'http://noblevalentidaechi.co.kr/', hallPrice: { meal: 105000, rental: 13500000, minGuests: 300, how: '꽃장식 대관료 포함, 예식 간격 90분, 보증은 웨딩북 추천 인원 기준', source: '웨딩북 공개 정가', url: 'https://www.weddingbook.com/weddinghall/798869d0-8017-11e8-aa8e-020502fcb5d0', at: '2026-12' } },
      { name: '빌라드지디 청담', insta: 'villadegd_chungdam', light: '밝은 홀', site: 'http://chungdamvilladegd.com/', area: '강남 청담', type: '하우스 웨딩', desc: '빌라드지디 브랜드의 청담 지점, 청담역 인근 하우스 웨딩', phone: '02-542-7513', phoneSource: 'http://chungdamvilladegd.com/', hallPrice: { meal: 135000, rental: 19000000, minGuests: 300, how: '앙피레홀 기준, 보증은 웨딩북 안내 수용 인원 기준', source: '웨딩북 공개 정가', url: 'https://www.weddingbook.com/weddinghall/316ba7c6-0f55-11ea-a3d0-0ab3aefe6e38', at: '2026-12' } },
      { name: '라움아트센터', insta: 'raum_wedding', light: '어두운 홀·야외', site: 'https://www.theraum.co.kr/', area: '강남 역삼', type: '하우스·컨벤션', desc: '마제스틱 볼룸 등 여러 베뉴를 운영하는 역삼동 웨딩 공간', phone: '02-538-3366', phoneSource: 'https://www.theraum.co.kr/', hallPrice: { meal: 168000, rental: 5500000, minGuests: 350, how: '웨딩북 "더 라움" 기준, 꽃장식 2,200만 원 별도, 예식 간격 300분', source: '웨딩북 공개 정가', url: 'https://www.weddingbook.com/weddinghall/745d1dbd-c5b1-11e6-93b9-0abe8d4f74d3', at: '2026-12' } },
      { name: '루클라비 더화이트', insta: 'luklavi_thewhite', light: '밝은 홀', phone: '02-3444-0777', phoneSource: 'https://www.instagram.com/p/DOABh9oE-fg/', area: '강남 논현', type: '채플 웨딩', desc: '2025년 문을 연 밝은 분위기의 단독홀, 학동역 인근', hallPrice: { meal: 130000, rental: 16000000, minGuests: 250, how: '꽃장식 대관료 포함, 출처별 대관료 1,050만~1,600만 원', source: '웨딩프렌즈 공개정보', url: 'https://app.myweddingfriendz.com/weddinghall/weddinghall_view.asp?PartnerNo=1125', at: '2026-12' } },
      { name: '서울웨딩타워', insta: 'swtower_', light: '어두운 홀', phone: '02-463-5000', phoneSource: 'https://www.weddingbook.com/weddinghall/fa8fc5a9-b08f-11e6-93b9-0abe8d4f74d3', site: 'http://swtower.com/', area: '송파 가락', type: '단독홀 컨벤션', desc: '아이웨딩 송파/잠실 인기 웨딩홀 1위로 소개된 곳, 가락몰 업무동', facts: { parking: '약 2,000대 규모 주차장 (공식 안내)' }, factSource: '서울웨딩타워 공식 홈페이지', hallPrice: { meal: 110000, rental: 10500000, minGuests: 350, how: '꽃장식 대관료 포함, 보증은 웨딩북 추천 인원 기준', source: '웨딩북 공개 정가', url: 'https://www.weddingbook.com/weddinghall/fa8fc5a9-b08f-11e6-93b9-0abe8d4f74d3', at: '2026-12' } },
      { name: '루벨 강동', light: '밝은 홀·어두운 홀', site: 'https://luvel.com/home/wedding1', area: '강동 천호', type: '가든 웨딩', desc: '천호역 인근 35층에 있는 로맨틱 가든 콘셉트 웨딩홀', phone: '02-6956-0230', phoneSource: 'https://luvel.com/', hallPrice: { meal: 90000, rental: 9000000, minGuests: 300, how: '2026년 정가 (2027년 대관료 1,000만·식대 10만 원), 보증은 웨딩북 안내 기준', source: '웨딩북 공개 정가', url: 'https://www.weddingbook.com/weddinghall/43ee6d9a-099d-11e9-ab42-020502fcb5d0', at: '2026-12' } },
      { name: '아펠가모 공덕', insta: 'apelgamo', site: 'https://www.apelgamo.com/home/wedding5', area: '마포 공덕', type: '채플 웨딩', desc: '채플 웨딩을 원할 때 많이 찾는 아펠가모의 지점', phone: '02-2197-0230', phoneSource: 'https://www.apelgamo.com/home/wedding5', hallPrice: { meal: 58300, rental: 2420000, minGuests: 150, how: '출처별 식대 5.83만~10만 원, 대관료 242만~1,000만 원', source: '한국소비자원 참가격', url: 'https://www.weddingnote.co.kr/halls/seoul/apelgamo-gongdeok', at: '2026-12' } },
      { name: 'JW 메리어트 동대문 스퀘어 서울', light: '어두운 홀', site: 'https://www.marriott.com/ko/hotels/seldp-jw-marriott-dongdaemun-square-seoul/weddings/', area: '종로 동대문', type: '호텔 웨딩', desc: '도심 접근성이 좋은 호텔 웨딩 연회장', phone: '02-2276-3000', phoneSource: 'https://www.marriott.com/ko/hotels/seldp-jw-marriott-dongdaemun-square-seoul/weddings/', hallPrice: { meal: 140000, rental: 5000000, minGuests: 150, how: '식대 14만~23만 원, 대관료 500만~1,800만 원부터', source: 'Aisle 공개 정가', url: 'http://aisle.wedding/venues/jw-marriott-dongdaemun-square-seoul-south-korea', at: '2026-12' } },
      { name: '아펠가모 광화문', insta: 'apelgamo', site: 'https://apelgamo.com/home/wedding3', area: '종로 광화문', type: '채플 웨딩', desc: '아펠가모 브랜드의 광화문 지점, 더케이트윈타워', phone: '02-730-0230', phoneSource: 'https://apelgamo.com/home/index', hallPrice: { meal: 110000, rental: 11000000, minGuests: 300, how: '꽃장식 대관료 포함, 예식 간격 90분, 보증은 웨딩북 추천 인원 기준', source: '웨딩북 공개 정가', url: 'https://www.weddingbook.com/weddinghall/b75e9925-1cef-11e6-93b9-0abe8d4f74d3', at: '2026-12' } },
      { name: '더 플라자 호텔', light: '어두운 홀', site: 'https://www.hoteltheplaza.com/m/kr/', area: '중구 시청', type: '호텔 웨딩', desc: '서울시청 앞 호텔 웨딩, 웨딩 라운지 5층', phone: '02-310-7720', phoneSource: 'https://www.instagram.com/theplaza_wedding/', hallPrice: { meal: 250000, rental: 4000000, minGuests: 100, how: '그랜드볼룸 기준, 꽃장식 1,800만 원 별도, 코스 요리', source: '웨딩북 공개 정가', url: 'https://www.weddingbook.com/weddinghall/5d7f0cdc-bdae-11e6-93b9-0abe8d4f74d3', at: '2026-12' } },
      { name: '더파티움 여의도', light: '밝은 홀·어두운 홀', site: 'https://www.thepartyum.com/', area: '영등포 여의도', type: '컨벤션', desc: '중소기업중앙회 건물의 여의도 웨딩홀, 그랜드컨벤션홀·파티움홀', phone: '02-784-0000', phoneSource: 'https://www.instagram.com/all_new_thepartyum/', hallPrice: { meal: 165000, rental: 26000000, minGuests: 300, how: '꽃장식 대관료 포함, 보증은 웨딩북 추천 인원 기준', source: '웨딩북 공개 정가', url: 'https://www.weddingbook.com/weddinghall/b6437f36-9ff0-11ea-9bb0-0ab3aefe6e38', at: '2026-12' } },
      { name: 'JK아트컨벤션', light: '밝은 홀·어두운 홀', site: 'http://www.jkart.co.kr/', area: '영등포 문래', type: '컨벤션', desc: '아이웨딩 신도림/영등포 인기 웨딩홀 1위로 소개된 곳, 문래역 인근', phone: '02-2628-9100', phoneSource: 'https://www.facebook.com/JK.ART.KR/', facts: { parking: '대·외부 약 600대, 6시간 무료 (공식 SNS 안내)' }, factSource: 'JK아트컨벤션 공식 SNS', hallPrice: { meal: 86000, rental: 11000000, minGuests: 250, how: '그랜드홀 기준, 꽃장식 대관료 포함, 뷔페', source: '웨딩북 공개 정가', url: 'https://www.weddingbook.com/weddinghall/35b166e9-f64d-11e5-b038-0afd0b3d84dd', at: '2026-12' } },
      { name: '더링크호텔서울', light: '밝은 홀·어두운 홀', site: 'https://www.thelinkseoul.com/', area: '구로 신도림', type: '호텔 웨딩', desc: '메리어트 트리뷰트 포트폴리오 호텔, 링크홀·베일리홀 등 여러 홀 운영', phone: '02-852-5000', phoneSource: 'https://www.instagram.com/p/DFMwRTCzRiJ/', hallPrice: { meal: 170000, rental: 28000000, minGuests: 300, how: '웨딩북 총액 7,900만 원(300명)에서 식대를 뺀 대관료, 꽃장식 대관료 포함', source: '웨딩북 공개 정가', url: 'https://www.weddingbook.com/weddinghall/dd3f0393-0a5c-11ee-a251-0ac98913430c', at: '2026-12' } },
      { name: '보타닉파크웨딩', insta: 'botanicparkwedding', light: '어두운 홀', site: 'http://botanicparkwedding.com/', area: '강서 마곡', type: '컨벤션', desc: '아이웨딩 마포/강서 인기 웨딩홀 1위로 소개된 곳, 마곡나루역 인근', phone: '02-2662-8300', phoneSource: 'https://www.facebook.com/BotanicPark.Wedding.Convention/', hallPrice: { meal: 91000, rental: 8600000, minGuests: 250, how: '꽃장식 대관료 포함, 보증은 웨딩북 추천 인원 기준', source: '웨딩북 공개 정가', url: 'https://www.weddingbook.com/weddinghall/34a2f60f-bd2d-11e6-93b9-0abe8d4f74d3', at: '2026-12' } },
 { name: '더컨벤션 영등포', phone: '02-6426-5000', phoneSource: 'https://blog.naver.com/haru9893/224151723363', area: '영등포', type: '컨벤션', desc: '더컨벤션 계열 3호점, 어둡고 웅장한 그랜드볼룸·다이너스티홀', light: '어두운 홀', hallPrice: { meal: 90000, rental: 8500000, minGuests: 300, source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0146', at: '2026-12' } },
 { name: '웨스턴베니비스 영등포', light: '어두운 홀', phone: '02-6297-7000', phoneSource: 'https://ydp.thebennevis.co.kr/', area: '영등포', type: '웨딩홀', desc: '웨딩 전용 단독 건물·단독홀, 예식 간격 90분', hallPrice: { meal: 132000, rental: 14300000, minGuests: 300, source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0403', at: '2026-12' } },
 { name: '웨딩여율리', phone: '02-6277-0777', phoneSource: 'https://blog.naver.com/clodie_j/224438271045', area: '영등포 여의도', type: '웨딩홀', desc: '여의도역 인근 단독홀, 버진로드 20m 은하수 조명', light: '어두운 홀', facts: { parking: '400대 · 무료(2시간), 유료(500원/10분)' }, factSource: '다이렉트결혼준비 공개 정보', hallPrice: { meal: 95000, rental: 11000000, minGuests: 300, source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0401', at: '2026-12' } },
 { name: '그레이스파티 신대방', light: '밝은 홀', phone: '02-858-1122', phoneSource: 'https://sonilog.tistory.com/82', area: '관악 신대방', type: '웨딩홀', desc: '신대방·구로디지털단지역 사이 단독홀, 천고 9m·버진로드 25m', hallPrice: { meal: 85000, rental: 12500000, minGuests: 300, source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0067', at: '2026-12' } },
 { name: '이룸웨딩컨벤션', insta: 'iruumwc', light: '어두운 홀', phone: '02-714-2121', phoneSource: 'http://iruumwedding.co.kr/brand/location.php', area: '마포 공덕', type: '컨벤션', desc: '경찰공제회 직영 단독홀, 공덕·마포역 2~5분. 2023년 8월 리뉴얼', facts: { parking: '300대 · 무료(2시간), 유료(1,000원/30분)' }, factSource: '다이렉트결혼준비 공개 정보', hallPrice: { meal: 80000, rental: 9000000, minGuests: 250, source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0408', at: '2026-12' } },
 { name: '웨딩시그니처', phone: '02-335-5400', phoneSource: 'http://signatureconvention.com/', area: '마포 합정', type: '웨딩홀', desc: '합정역 2~3분, 웨딩 전용 5층 건물에 아너스홀·트리니티홀', light: '어두운 홀', facts: { parking: '520대' }, factSource: '다이렉트결혼준비 공개 정보', hallPrice: { meal: 89000, rental: 9500000, minGuests: 250, source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0399', at: '2026-12' } },
 { name: '서울가든호텔', phone: '02-710-7200', phoneSource: 'https://www.seoulgarden.co.kr/view/viewLink.do?page=homepage/KOR/facilities/iris', area: '마포 공덕', type: '호텔 웨딩', desc: '38년 된 호텔의 단독홀, 3시간 간격으로 여유 있는 예식', facts: { parking: '300대 · 무료3시간' }, factSource: '다이렉트결혼준비 공개 정보', hallPrice: { meal: 88000, rental: 5500000, minGuests: 30, how: '식대 88,000원~110,000원, 생화 장식 880만 원 별도', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0283', at: '2026-12' } },
 { name: '케이터틀', insta: 'kturtle.wedding', light: '밝은 홀·어두운 홀', phone: '0507-1332-3611', phoneSource: 'https://blog.naver.com/recom9/224462231446', area: '마포', type: '웨딩홀', desc: '웅장한 컨벤션홀과 하우스웨딩 느낌의 라페네트레홀, 예식 간격 90분', hallPrice: { meal: 79000, rental: 7900000, minGuests: 250, how: '홀별 대관료 790만·990만 원', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0464', at: '2026-12' } },
 { name: '로얄파크컨벤션', insta: 'royal.park.wedding', phone: '02-793-2900', phoneSource: 'https://blog.naver.com/activejimin/223492060335', area: '용산 삼각지 전쟁기념관', type: '컨벤션', desc: '2023년 10월 문을 연 전쟁기념관 안 웨딩홀, 천고 7m·버진로드 20m', light: '밝은 홀', hallPrice: { meal: 139000, rental: 16000000, minGuests: 300, source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0179', at: '2026-12' } },
 { name: '나인트리 프리미어 로카우스 호텔 서울 용산', light: '밝은 홀·어두운 홀', phone: '02-6923-8080', phoneSource: 'https://www.rokaushotel.com/view/viewLink.do?page=homepage/KOR/facilities/Harmonis', area: '용산', type: '호텔 웨딩', desc: '2023년 4월 오픈, 라이트 그레이톤 모던 클래식 호텔 웨딩', hallPrice: { meal: 100000, rental: 4400000, minGuests: 200, how: '연출료 330만 원·꽃장식 880만 원 별도', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0076', at: '2026-12' } },
      { name: '하우스 오브 더 라움 광진', insta: 'house_of_theraum', phone: '02-6457-8100', phoneSource: 'https://houseoftheraum.co.kr/', area: '광진', type: '하우스 웨딩', desc: '라움 계열 하우스웨딩, 예식 간격 120분·꽃장식 대관료 포함', hallPrice: { meal: 130000, rental: 15000000, minGuests: 200, how: '보증은 웨딩북 추천 인원 기준, 추천 인원 200명', source: '웨딩북 공개 정가', url: 'https://www.weddingbook.com/weddinghall/959c9785-edd2-11ef-9d4f-023379a10fd2', at: '2026-12' } },
      { name: '까사그랑데 건대', light: '밝은 홀', phone: '02-467-1002', phoneSource: 'https://www.instagram.com/casagrande_centro/', area: '광진 건대입구', type: '웨딩홀', desc: '건대입구의 까사그랑데 지점, 예식 간격 90분·꽃장식 대관료 포함', hallPrice: { meal: 121000, rental: 14300000, minGuests: 250, how: '보증은 웨딩북 추천 인원 기준, 추천 인원 250명', source: '웨딩북 공개 정가', url: 'https://www.weddingbook.com/weddinghall/637fffd0-157d-11ee-a251-0ac98913430c', at: '2026-12' } },
      { name: '스타시티아트홀', area: '광진 건대입구', type: '웨딩홀', desc: '건대입구역 3분, 최대 300명 단독홀. 주차 약 1,000대·하객 2시간 무료', phone: '02-430-8000', phoneSource: 'https://www.weddingbook.com/weddinghall/1c5e92b8-861e-11e6-93b9-0abe8d4f74d3', facts: { exclusive: '단독홀 (웨딩북 안내)', parking: '약 1,000대 · 하객 2시간 무료' }, factSource: '웨딩북 공개 정보', hallPrice: { meal: 95000, rental: 9500000, minGuests: 300, how: '보증은 웨딩북 추천 인원 기준, 세미뷔페', source: '웨딩북 공개 정가', url: 'https://www.weddingbook.com/weddinghall/1c5e92b8-861e-11e6-93b9-0abe8d4f74d3', at: '2026-12' } },
      { name: '웨딩스퀘어 강변점', light: '어두운 홀', area: '광진 강변역 테크노마트', type: '컨벤션', desc: '강변역 2분, 그레이스·아모르·베니르·루시드 4개 홀', phone: '02-3424-7000', phoneSource: 'https://www.weddingbook.com/weddinghall/22a5fb07-3782-11e6-93b9-0abe8d4f74d3', facts: { parking: '약 2,000대' }, factSource: '웨딩북 공개 정보', hallPrice: { meal: 80000, rental: 8000000, minGuests: 250, how: '보증은 웨딩북 추천 인원 기준, 4개 홀 같은 정가, 홀별 250~300명', source: '웨딩북 공개 정가', url: 'https://www.weddingbook.com/weddinghall/22a5fb07-3782-11e6-93b9-0abe8d4f74d3', at: '2026-12' } },
      { name: 'KU컨벤션웨딩홀', area: '광진 군자', type: '컨벤션', desc: '건국대 동문회관, 군자역 5분', phone: '02-447-7005', phoneSource: 'https://www.weddingbook.com/weddinghall/64824241-9690-11e6-93b9-0abe8d4f74d3', hallPrice: { meal: 85000, rental: 9000000, minGuests: 200, how: '보증은 웨딩북 추천 인원 기준, 뷔페, 수용 200명', source: '웨딩북 공개 정가', url: 'https://www.weddingbook.com/weddinghall/64824241-9690-11e6-93b9-0abe8d4f74d3', at: '2026-12' } },
      { name: '마리앤코 건대점', light: '밝은 홀', phone: '02-541-2111', phoneSource: 'https://marieenco.co.kr/place/15', area: '광진 건대입구', type: '스몰 웨딩', desc: '60명 안팎 소규모 예식, 예식 간격 180분', hallPrice: { meal: 72000, rental: 0, minGuests: 60, how: '보증은 웨딩북 추천 인원 기준, 대관료 0원, 꽃장식 200만 원 별도, 추천 인원 60명', source: '웨딩북 공개 정가', url: 'https://www.weddingbook.com/weddinghall/fafcd52e-e374-11ea-9bb0-0ab3aefe6e38', at: '2026-12' } },
      { name: '디노체컨벤션', insta: 'dinozze_convention', area: '성동 왕십리역', type: '컨벤션', desc: '왕십리역 민자역사 단독홀, 역에서 도보 1분·주차 1,200대', phone: '02-2200-1166', phoneSource: 'https://www.weddingbook.com/weddinghall/475c8f0a-1d62-11e6-93b9-0abe8d4f74d3', facts: { exclusive: '단독홀 (웨딩북 안내)', parking: '약 1,200대' }, factSource: '웨딩북 공개 정보', hallPrice: { meal: 80000, rental: 8000000, minGuests: 250, how: '보증은 웨딩북 추천 인원 기준, 예식 간격 80분, 추천 인원 250명', source: '웨딩북 공개 정가', url: 'https://www.weddingbook.com/weddinghall/475c8f0a-1d62-11e6-93b9-0abe8d4f74d3', at: '2026-12' } },
      { name: '레노스블랑쉬', light: '어두운 홀', phone: '02-2295-9925', phoneSource: 'https://www.instagram.com/lesnoces_official/', area: '성동', type: '웨딩홀', desc: '식대 5만 원대의 가성비 웨딩홀, 예식 간격 60분', hallPrice: { meal: 58000, rental: 3800000, minGuests: 200, how: '추천 인원 200명', source: '웨딩북 공개 정가', url: 'https://www.weddingbook.com/weddinghall/d5109a3e-98ce-11e6-93b9-0abe8d4f74d3', at: '2026-12' } },
      { name: '테라리움 서울', insta: 'terrariumseoul', light: '어두운 홀', phone: '033-269-7000', phoneSource: 'https://www.terrariumseoul.com/', area: '노원 하계역', type: '웨딩홀', desc: '2023년 9월 오픈, 하계역 도보 7분. 천고 8m·버진로드 23m', facts: { parking: '700대 · 무료 2시간' }, factSource: '다이렉트결혼준비 공개 정보', hallPrice: { meal: 75000, rental: 7000000, minGuests: 250, source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0476', at: '2026-12' } },
      { name: 'DMC타워웨딩', light: '밝은 홀·어두운 홀', area: '마포', type: '컨벤션', desc: '디지털미디어시티역과 연결된 웨딩홀, 밝은 펠리체홀·어두운 그랜드볼룸홀 등 3개 홀', phone: '1899-1221', phoneSource: 'https://www.dmcwedding.co.kr/reservation/wedding/', hallPrice: { meal: 93000, rental: 17000000, minGuests: 150, how: '꽃장식 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0006', at: '2026-12' } },
      { name: 'L65호텔웨딩컨벤션', light: '어두운 홀·야외', area: '동대문', type: '호텔 웨딩', desc: '청량리역과 연결, 2024년 3월 오픈. 샹들리에 컨벤션홀과 야외로 이어지는 가든홀', phone: '02-2184-4500', phoneSource: 'https://www.instagram.com/p/C2_lt1TP3cD/', hallPrice: { meal: 119000, rental: 11000000, minGuests: 250, how: '꽃장식 770만 원 별도', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0020', at: '2026-12' } },
      { name: 'PJ호텔', light: '밝은 홀·어두운 홀', area: '중', type: '호텔 웨딩', desc: '을지로4가·충무로역 도보 5분, 1층 밝은 뮤즈홀과 4층 어두운 헤스티아홀', phone: '02-6670-7332', phoneSource: 'https://www.instagram.com/p/Db4yJP5E4Nn/', hallPrice: { meal: 95000, rental: 9800000, minGuests: 200, how: '꽃장식 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0021', at: '2026-12' } },
      { name: '규수당 문래점', area: '영등포', type: '웨딩홀', desc: '문래역 도보 5분 단독홀, 조명으로 밝은 분위기와 차분한 분위기를 고를 수 있는 곳', phone: '02-332-9000', phoneSource: 'https://www.instagram.com/p/DcLZdokSweN/', hallPrice: { meal: 70000, rental: 6800000, minGuests: 200, how: '꽃장식 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0053', at: '2026-12' } },
      { name: '그랜드 워커힐 서울', light: '밝은 홀·야외', area: '광진', type: '호텔 웨딩', desc: '한강이 보이는 비스타홀과 야외 가든 웨딩(애스톤 하우스)을 운영하는 호텔', phone: '1670-0005', phoneSource: 'https://www.walkerhill.com/grandwalkerhillseoul/ContactUs', hallPrice: { meal: 150000, rental: 6000000, minGuests: 50, how: '꽃장식 2,500만 원 별도, 연출료 770만 원 별도, 식대 13만~26만 원', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0060', at: '2026-12' } },
      { name: '그랜드 인터컨티넨탈 서울 파르나스', area: '강남', type: '호텔 웨딩', desc: '삼성역 코엑스 옆 호텔, 최대 940명 그랜드볼룸과 소규모 오키드·로즈 웨딩', phone: '02-559-7777', phoneSource: 'https://pf.kakao.com/_lzVql/106486213', hallPrice: { meal: 180000, rental: 8800000, minGuests: 10, how: '꽃장식 2,400만 원 별도, 연출료 550만 원 별도, 식대 18만~20만 원', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0061', at: '2026-12' } },
      { name: '그랜드 하얏트 서울', area: '용산', type: '호텔 웨딩', desc: '남산 자락 호텔, 그랜드볼룸과 스몰웨딩용 남산룸 운영', hallPrice: { meal: 170000, rental: 4000000, minGuests: 80, how: '꽃장식 1,910만 원 별도, 연출료 450만 원 별도', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0063', at: '2026-12' } },
      { name: '글래드 여의도', area: '영등포', type: '호텔 웨딩', desc: '국회의사당역 도보 2분 여의도 호텔, 미디어월 연출', phone: '02-6222-5222', phoneSource: 'https://pf.kakao.com/_kmIHn', hallPrice: { meal: 95000, rental: 5000000, minGuests: 200, how: '꽃장식 950만 원 별도', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0069', at: '2026-12' } },
      { name: '노보텔 앰배서더 서울 강남', area: '강남', type: '호텔 웨딩', desc: '신논현역 대로변 호텔, 동시 웨딩 샴페인홀과 소규모 분리 웨딩 보르도홀', phone: '02-567-1101', phoneSource: 'https://www.ambatel.com/gangnam', hallPrice: { meal: 100000, rental: 7000000, minGuests: 150, how: '꽃장식 900만 원 별도, 연출료 200만 원 별도, 식대 10만~13만 원', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0080', at: '2026-12' } },
      { name: '더뉴컨벤션웨딩', light: '밝은 홀', area: '강서', type: '컨벤션', desc: '발산역 도보 3분 웨딩 단독 건물, 밝은 르노브홀과 샹들리에 더뉴홀', phone: '1661-3303', phoneSource: 'https://www.instagram.com/p/DKYawfyySMw/', hallPrice: { meal: 82000, rental: 9000000, minGuests: 200, how: '꽃장식 대관료 포함, 연출료 300만 원 별도, 식대 8.2만~9.5만 원', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0122', at: '2026-12' } },
      { name: '더베네치아', area: '송파', type: '웨딩홀', desc: '잠실역 도보 3분 단독홀, 원목 브라운 톤의 차분한 홀(2026년 하반기 리뉴얼 예정)', hallPrice: { meal: 75000, rental: 7500000, minGuests: 200, how: '꽃장식 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0130', at: '2026-12' } },
      { name: '더베뉴지서울', light: '밝은 홀·어두운 홀', area: '강서', type: '컨벤션', desc: '발산역 도보 4분, 강서 최대 규모로 어두운 홀과 밝은 하우스 웨딩홀을 함께 운영', hallPrice: { meal: 85000, rental: 11000000, minGuests: 150, how: '꽃장식 대관료 포함, 식대 7.3만~8.5만 원', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0131', at: '2026-12' } },
      { name: '더세인트', light: '밝은 홀·어두운 홀', area: '구로', type: '웨딩홀', desc: '신도림역 1번 출구 연결, 어두운 그랜드볼룸과 41층 밝은 파노라마홀', hallPrice: { meal: 130000, rental: 26000000, minGuests: 200, how: '꽃장식 대관료 포함, 식대 11만~13만 원', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0136', at: '2026-12' } },
      { name: '더청담', area: '강남', type: '웨딩홀', desc: '압구정로데오역 도보 10분 웨딩 단독 건물, 노블레스홀과 루프탑 소규모 홀 더돔', phone: '02-518-8001', phoneSource: 'https://www.instagram.com/p/DfLexXgsh9y/', hallPrice: { meal: 95000, rental: 9500000, minGuests: 150, how: '꽃장식 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0142', at: '2026-12' } },
      { name: '더화이트베일', light: '밝은 홀', area: '서초', type: '웨딩홀', desc: '남부터미널역 도보 3분, 화이트·브라운·모던 3개 홀과 한정식 연회', phone: '02-3474-5000', phoneSource: 'http://wv.zlz.co.kr/xe/hall4', hallPrice: { meal: 85000, rental: 9500000, minGuests: 250, how: '꽃장식 대관료 포함, 식대 8.5만~9.5만 원', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0154', at: '2026-12' } },
      { name: '라마다 서울 신도림 호텔', area: '구로', type: '호텔 웨딩', desc: '신도림역 인근 2017년 오픈 호텔, 3개 층 웨딩홀과 90분 간격 예식', phone: '02-2162-2100', phoneSource: 'http://www.ramadasindorim.com/myreg/sub09_3', hallPrice: { meal: 160000, rental: 24000000, minGuests: 300, how: '꽃장식 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0162', at: '2026-12' } },
      { name: '라비니움', light: '밝은 홀·어두운 홀', area: '송파', type: '웨딩홀', desc: '천호역 바로 앞 단독 건물, 2024년 10월 오픈. 어두운 리츄얼홀과 밝은 가든형 블룸홀', phone: '02-472-7004', phoneSource: 'https://pf.kakao.com/_dRpfG/109357241', hallPrice: { meal: 110000, rental: 13000000, minGuests: 300, how: '꽃장식 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0164', at: '2026-12' } },
      { name: '라비두스', light: '야외', area: '중', type: '하우스 웨딩', desc: '중구 도심 속 대저택형 소셜 베뉴, 실내·테라스·야외 웨딩 가능', phone: '02-2265-7000', phoneSource: 'http://www.laviedouce.co.kr/32', hallPrice: { meal: 110000, rental: 5500000, minGuests: 100, how: '꽃장식 660만 원 부터 별도, 연출료 440만 원 별도, 식대 11만~22만 원', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0167', at: '2026-12' } },
      { name: '라이즈 호텔', light: '야외', area: '마포', type: '호텔 웨딩', desc: '홍대입구 메리어트 계열 호텔, 50~200명 웨딩과 루프탑 야외 웨딩', hallPrice: { meal: 99000, rental: 0, minGuests: 50, how: '꽃장식 880만 원 별도, 연출료 400만 원 별도, 식대 9.9만~17만 원', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0170', at: '2026-12' } },
      { name: '롯데호텔 서울', area: '중', type: '호텔 웨딩', desc: '을지로입구역 앞 호텔, 크리스탈·사파이어 볼룸과 소규모 연회장 운영', hallPrice: { meal: 165000, rental: 0, minGuests: 20, how: '꽃장식 1,650만 원 별도, 연출료 660만 원 별도', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0186', at: '2026-12' } },
      { name: '롯데호텔 월드', area: '송파', type: '호텔 웨딩', desc: '잠실역과 연결된 호텔, 사파이어 볼룸과 파티형 에메랄드룸', phone: '02-411-7575', phoneSource: 'https://www.lottehotel.com/world-hotel/ko/wedding-convention/hotel-wedding/overview', hallPrice: { meal: 180000, rental: 0, minGuests: 100, how: '꽃장식 1,100만 원 별도, 연출료 120만 원 별도, 식대 13만~18만 원', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0187', at: '2026-12' } },
      { name: '루이비스컨벤션 송파문정점', light: '어두운 홀', area: '송파', type: '컨벤션', desc: '문정역 셔틀버스 운행, 어두운 톤 2개 홀과 80분 예식 간격, 주차 약 1,300대', phone: '02-6281-9000', phoneSource: 'https://lvwedding.co.kr/n_sub05/n_sub05_02.html', hallPrice: { meal: 87000, rental: 9500000, minGuests: 300, how: '꽃장식 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0192', at: '2026-12' } },
      { name: '메이필드호텔 서울', light: '어두운 홀·야외', area: '강서', type: '호텔 웨딩', desc: '강서 지역 호텔, 다크 그레이톤 볼룸과 유럽식 종탑 야외 웨딩·전통혼례', phone: '02-2660-9200', phoneSource: 'https://mayfield.co.kr/wedding/grand.html', hallPrice: { meal: 140000, rental: 5500000, minGuests: 100, how: '꽃장식 1,320만 원 별도, 연출료 330만 원 별도, 식대 12만~18만 원', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0207', at: '2026-12' } },
      { name: '라루체', light: '밝은 홀', area: '중', type: '하우스 웨딩', desc: '명동역 도보 2분 웨딩 단독 건물, 밝은 하우스 웨딩 스타일 3개 홀', phone: '02-766-8200', phoneSource: 'https://www.lalucewedding.co.kr/Reservation', hallPrice: { meal: 110000, rental: 15000000, minGuests: 180, how: '꽃장식 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0210', at: '2026-12' } },
      { name: '벨라루체웨딩홀 서울점', light: '밝은 홀', area: '동대문', type: '웨딩홀', desc: '회기역 도보 4분 웨딩 단독 건물, 2024년 4월 오픈. 밝은 벨라홀·가든형 루체홀 등 3개 홀', phone: '02-2242-6312', phoneSource: 'https://www.instagram.com/p/DLSAHTYSsCH/', hallPrice: { meal: 88000, rental: 8800000, minGuests: 200, how: '꽃장식 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0219', at: '2026-12' } },
      { name: '보코 서울 강남', area: '강남', type: '호텔 웨딩', desc: '신논현역 인근 IHG 계열 호텔, 단독홀과 LED 미디어월 연출', hallPrice: { meal: 99000, rental: 11000000, minGuests: 100, how: '꽃장식 600만 원 별도, 연출료 400만 원 별도, 식대 9.9만~14.9만 원', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0222', at: '2026-12' } },
      { name: '빌라드지디 논현', light: '야외', area: '강남', type: '하우스 웨딩', desc: '강남 도심 속 야외 정원 느낌의 하우스 웨딩, 3시간 간격 예식', phone: '02-547-3381', phoneSource: 'https://www.facebook.com/villadegd/', hallPrice: { meal: 90000, rental: 11000000, minGuests: 200, how: '꽃장식 600만 원 별도', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0272', at: '2026-12' } },
      { name: '삼청각', area: '성북', type: '한옥 웨딩', desc: '북악산 자락 한옥 복합문화공간, 2022년 4월 리뉴얼', phone: '02-765-3000', phoneSource: 'https://www.instagram.com/samcheonggak_official/reels/', hallPrice: { meal: 180000, rental: 20000000, minGuests: 50, how: '꽃장식 1,500만 원 별도, 연출료 150만 원 별도', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0278', at: '2026-12' } },
      { name: '시그니엘 서울', area: '송파', type: '호텔 웨딩', desc: '롯데월드타워 안 호텔, 미쉐린 3스타 셰프 메뉴로 알려진 곳', phone: '02-3213-1777', phoneSource: 'https://www.lottehotel.com/seoul-signiel/ko/wedding-convention/hotel-wedding/overview', hallPrice: { meal: 200000, rental: 6500000, minGuests: 150, how: '꽃장식 2,800만 원 별도, 연출료 550만 원 별도, 식대 20만~32만 원', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0327', at: '2026-12' } },
      { name: '아모리스 역삼', area: '강남', type: '웨딩홀', desc: '역삼 GS타워 웨딩홀, 아르데코 콘셉트와 특수조명 연출', phone: '02-2005-1010', phoneSource: 'https://m.amoris.co.kr/mobile/board/community/notice_view.htm', hallPrice: { meal: 110000, rental: 6600000, minGuests: 300, how: '꽃장식 660만 원 별도, 식대 11만~14만 원', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0335', at: '2026-12' } },
      { name: '앰배서더 서울 풀만 호텔', area: '중', type: '호텔 웨딩', desc: '2021년 리노베이션 후 다시 문을 연 동대입구 인근 앰배서더 그룹 호텔', phone: '02-2270-3123', phoneSource: 'https://m.ambatel.com/theambassador/seoul/ko/weddingView.do?wedding_contents_seq=89', hallPrice: { meal: 150000, rental: 8800000, minGuests: 100, how: '꽃장식 1,600만 원 별도, 연출료 440만 원 별도, 식대 15만~18만 원', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0355', at: '2026-12' } },
      { name: '여의도웨딩컨벤션', light: '어두운 홀', area: '영등포', type: '컨벤션', desc: '여의도역 도보 8분 KT 사옥 안 단독홀, 어두운 톤 그랜드볼룸', phone: '02-761-3800', phoneSource: 'https://www.instagram.com/p/CH9OHv5jvs8/', hallPrice: { meal: 89000, rental: 9000000, minGuests: 300, how: '꽃장식 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0369', at: '2026-12' } },
      { name: '월드컵컨벤션', area: '마포', type: '컨벤션', desc: '2022년 6월 오픈, 32m 버진로드 임페리얼볼룸, 주차 2,000대 이상', phone: '02-3152-7700', phoneSource: 'https://www.instagram.com/p/DG15T73B-oP/', hallPrice: { meal: 89000, rental: 8500000, minGuests: 250, how: '꽃장식 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0391', at: '2026-12' } },
      { name: '웨스턴베니비스 신도림', light: '어두운 홀', area: '구로', type: '웨딩홀', desc: '신도림역과 연결, 어두운 분위기 3개 홀, 70~80분 예식 간격', hallPrice: { meal: 75000, rental: 7500000, minGuests: 250, how: '꽃장식 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0402', at: '2026-12' } },
      { name: '조선 팰리스 서울 강남', area: '강남', type: '호텔 웨딩', desc: '테헤란로 5성급 호텔, 2021년 오픈. 3개 웨딩 공간', phone: '02-727-7200', phoneSource: 'https://jpg.josunhotel.com/m/about/contactUs.do', hallPrice: { meal: 200000, rental: 5500000, minGuests: 50, how: '꽃장식 2,500만 원 별도, 연출료 660만 원 별도, 식대 20만~25만 원', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0442', at: '2026-12' } },
      { name: '콘래드 서울', area: '영등포', type: '호텔 웨딩', desc: '여의도 호텔, 천고 7m 그랜드볼룸과 200~300명 파크볼룸', phone: '02-6137-7000', phoneSource: 'https://www.conradseoul.co.kr/hub/ko/cstmr/contact.do', hallPrice: { meal: 160000, rental: 22000000, minGuests: 50, how: '꽃장식 대관료 포함, 식대 16만~18만 원', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0472', at: '2026-12' } },
      { name: '포시즌스 호텔 서울', light: '야외', area: '종로', type: '호텔 웨딩', desc: '광화문 호텔, 그랜드·누리 볼룸과 가든테라스 웨딩', phone: '02-6388-5000', phoneSource: 'https://www.fourseasons.com/kr/seoul/weddings/contact-us/', hallPrice: { meal: 180000, rental: 0, minGuests: 80, how: '꽃장식 1,300만 원 별도, 연출료 350만 원 별도, 식대 18만~25만 원', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0497', at: '2026-12' } },
      { name: '호텔 파크하비오', area: '송파', type: '호텔 웨딩', desc: '장지역·문정역 도보 4분, 500명 단독홀과 3시간 예식 간격, 코스 요리', phone: '02-6925-2900', phoneSource: 'https://www.facebook.com/Hotelparkhabio/', hallPrice: { meal: 120000, rental: 12000000, minGuests: 200, how: '꽃장식 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0533', at: '2026-12' } },
      { name: '안다즈 서울 강남', area: '강남', type: '호텔 웨딩', desc: '하얏트 계열 5성급 호텔, 10명부터 150명까지 소규모 웨딩', phone: '02-2193-7000', phoneSource: 'https://pf.kakao.com/_NxbLMxb/53611029', hallPrice: { meal: 120000, rental: 0, minGuests: 10, how: '꽃장식 1,320만 원 별도, 연출료 275만 원 별도, 식대 12만~17만 원', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0347', at: '2026-12' } },
      { name: '에스가든 강남점', area: '서초', type: '웨딩홀', desc: '새로 문을 연 서초 웨딩홀, 연회석 1,200석', phone: '02-575-8333', phoneSource: 'https://www.sgardengangnam.com/', hallPrice: { meal: 120000, rental: 22000000, minGuests: 200, how: '꽃장식 1,500만 원 별도', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0517', at: '2026-12' } },
      { name: '아모르하우스', area: '강남 역삼', type: '하우스 웨딩', desc: '역삼역 도보 10분, 하루 두 팀 3시간 간격 하우스 웨딩', hallPrice: { meal: 70000, rental: 2000000, minGuests: 100, how: '꽃장식 조화 100만 원·생화 320만~450만 원 별도, 웨딩 디렉팅 50만 원 별도, 비수기 보증 50명', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0334', at: '2026-12' } },
      { name: '라플레이스 파티하우스', area: '강남 대치', type: '하우스 웨딩', desc: '선릉역 근처 레스토랑형 하우스 웨딩, 3시간 간격 200명 미만', hallPrice: { meal: 90000, rental: 8500000, minGuests: 50, how: '꽃장식·연출료 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0172', at: '2026-12' } },
      { name: '아만티호텔', area: '마포', type: '호텔 웨딩', desc: '단독홀 호텔 웨딩, 옛 청기와웨딩홀', phone: '02-334-3111', phoneSource: 'https://www.facebook.com/amantihotelseoul/photos/hotel-amanti-02-334-3111-02-332-0158-urban-paradise-%EC%9B%A8%EB%94%A9-poolparty-poolside-weddin/2374941842745530/', hallPrice: { meal: 88000, rental: 8500000, minGuests: 300, how: '꽃장식·연출료 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0333', at: '2026-12' } },
      { name: '온즈드롬 크리에이티브 합정점', area: '마포 합정', type: '하우스 웨딩', desc: '단독 건물 하우스 웨딩, 셰프 코스 요리', hallPrice: { meal: 108000, rental: 16000000, minGuests: 150, how: '꽃장식 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0381', at: '2026-12' } },
      { name: '온즈드롬', light: '야외', area: '중 명동', type: '하우스 웨딩', desc: '명동역 건물 18층 루프탑 하우스 웨딩, 남산 전망', hallPrice: { meal: 77000, rental: 9350000, minGuests: 200, how: '꽃장식 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0379', at: '2026-12' } },
      { name: '더베르G', light: '밝은 홀', area: '영등포', type: '하우스 웨딩', desc: '그린·화이트 톤 정원 느낌의 웨딩홀, 2025년 9월 오픈', phone: '02-2088-5272', phoneSource: 'https://www.instagram.com/the.verde.g/', hallPrice: { meal: 120000, rental: 6000000, minGuests: 250, how: '꽃장식 1,200만 원 별도, 연출료 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/theverde-g', at: '2026-12' } },
      { name: '베뉴비안', area: '영등포', type: '웨딩홀', desc: '옛 백악관웨딩문화원, 2024년 리뉴얼 오픈', hallPrice: { meal: 60000, rental: 2500000, minGuests: 80, how: '꽃장식(조화) 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0216', at: '2026-12' } },
      { name: '더컨벤션 송파문정', light: '어두운 홀', area: '송파 문정', type: '컨벤션', desc: '문정역 도보 5분, 어두운 톤의 그랜드볼룸·아모르홀', hallPrice: { meal: 120000, rental: 11200000, minGuests: 300, how: '꽃장식 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0145', at: '2026-12' } },
      { name: '그랜드컨벤션센터', light: '밝은 홀·어두운 홀', area: '영등포 당산', type: '컨벤션', desc: '당산역 1분, 어두운 그랜드홀과 밝은 채플 리젠시홀', hallPrice: { meal: 70000, rental: 7000000, minGuests: 250, how: '꽃장식 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0062', at: '2026-12' } },
      { name: '브라이드밸리', light: '어두운 홀', area: '강남', type: '웨딩홀', desc: '양재역 도보 3분, 블랙톤 단독홀과 90분 예식 간격', phone: '02-2058-0406', phoneSource: 'https://m.blog.naver.com/bvalleyinfo/223124266095', hallPrice: { meal: 85000, rental: 8500000, minGuests: 250, how: '꽃장식 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0267', at: '2026-12' } },
      { name: '메종드아나하', light: '어두운 홀', area: '강남 역삼', type: '웨딩홀', desc: '신라스테이 역삼의 단독홀, 한 층에 홀·연회장·신부대기실', hallPrice: { meal: 150000, rental: 15500000, minGuests: 200, how: '꽃장식 대관료 포함, 보증 200~300명', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0208', at: '2026-12' } },
      { name: 'KDW웨딩', light: '밝은 홀·어두운 홀', area: '강동', type: '웨딩홀', desc: '강동역 도보 5분, 밝은 마이더스홀과 블랙스톤홀', hallPrice: { meal: 88000, rental: 9000000, minGuests: 220, how: '꽃장식 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0018', at: '2026-12' } },
      { name: '메리스에이프럴', area: '강남', type: '하우스 웨딩', desc: '꽃 장식과 파티 스타일링을 함께 하는 소규모 하우스', phone: '02-514-3676', phoneSource: 'https://marysapril.co.kr/Location', hallPrice: { meal: 70000, rental: 3000000, minGuests: 100, how: '꽃장식 350만 원 별도, 연출료 150만 원 별도', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0205', at: '2026-12' } },
      { name: '루나미엘레', area: '영등포 여의도', type: '웨딩홀', desc: '여의도 그랜드볼룸과 한강이 보이는 컨벤션홀', phone: '02-783-8811', phoneSource: 'http://lunamiele.co.kr/reservation/wedding/', hallPrice: { meal: 100000, rental: 11000000, minGuests: 250, how: '꽃장식 550만 원 부터 별도', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0189', at: '2026-12' } },
      { name: '엘컨벤션', area: '구로', type: '컨벤션', desc: '구로디지털단지의 호텔형 컨벤션, 옛 G밸리컨벤션', hallPrice: { meal: 66000, rental: 6600000, minGuests: 200, how: '꽃장식 300만 원 별도, 식대 6.6만~7.7만 원', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0365', at: '2026-12' } },
      { name: '한국의집', light: '야외', area: '중', type: '한옥 웨딩', desc: '한옥 중정에서 치르는 전통 혼례, 일요일 하루 2팀', hallPrice: { meal: 150000, rental: 8000000, minGuests: 50, how: '꽃장식 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0520', at: '2026-12' } },
      { name: '크레스트72', area: '중', type: '하우스 웨딩', desc: '남산 아래 정원이 있는 하우스 웨딩 공간', phone: '02-2232-7366', phoneSource: 'https://www.instagram.com/p/DG5E-TxTI6d/', hallPrice: { meal: 132000, rental: 16500000, minGuests: 150, how: '꽃장식 1,650만 원 별도, 식대 7.7만~13.2만 원', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0473', at: '2026-12' } },
      { name: '서울신라호텔', area: '중', type: '호텔 웨딩', desc: '전문 디렉터가 제안하는 디자인 웨딩, 한식·양식·중식 코스', hallPrice: { meal: 200000, rental: 11000000, minGuests: 200, how: '꽃장식 3,850만 원 별도, 연출료 550만 원 별도, 식대 20만~25만 원', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0530', at: '2026-12' } },
      { name: '노보텔 앰배서더 서울 동대문', area: '중', type: '호텔 웨딩', desc: '하루 두 번 단독홀 예식, 200명 내외 호텔 연회장', phone: '02-2278-4100', phoneSource: 'https://www.ambatel.com/novotel/dongdaemun/En/weddingView.do?wedding_contents_seq=74', hallPrice: { meal: 95000, rental: 0, minGuests: 150, how: '꽃장식 770만 원 별도, 연출료 500만 원 별도, 식대 9.5만~13만 원', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0081', at: '2026-12' } },
      { name: '핸더스', area: '종로 북촌', type: '한옥 웨딩', desc: '북촌 한옥마을 복합문화공간, 10~40명 한옥 웨딩', hallPrice: { meal: 60000, rental: 2300000, minGuests: 10, how: '꽃장식 240만 원 부터 별도, 연출료 120만 원 부터 별도, 식대 6만~10만 원, 지정 케이터링 이용', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0524', at: '2026-12' } },
      { name: '틸티드한남', area: '용산 한남', type: '하우스 웨딩', desc: '단독 주택에서 하는 프라이빗 하우스 웨딩', phone: '010-2701-3083', phoneSource: 'https://tiltedhannam.com/', hallPrice: { meal: 98000, rental: 5500000, minGuests: 120, how: '꽃장식 980만 원 별도', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0478', at: '2026-12' } },
      { name: 'SWC웨딩', light: '밝은 홀', area: '종로', type: '웨딩홀', desc: '동묘앞역 6번 출구 앞, 11층 스카이라운지의 밝은 단독홀', hallPrice: { meal: 70000, rental: 6000000, minGuests: 200, how: '꽃장식·연출료 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0022', at: '2026-12' } },
      { name: '석파랑', area: '종로', type: '한옥 웨딩', desc: '흥선대원군 별장 한옥과 현대식 석파랑2.0', hallPrice: { meal: 130000, rental: 4000000, minGuests: 100, how: '꽃장식 980만 원 별도', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0291', at: '2026-12' } },
      { name: '마리나파크', light: '야외', area: '서초', type: '웨딩홀', desc: '한강 위 선상 웨딩홀, 하루 2팀 야외 가든웨딩', phone: '02-596-2440', phoneSource: 'https://www.marinapark.co.kr/service-page/private-events', hallPrice: { meal: 78000, rental: 3000000, minGuests: 200, how: '꽃장식 550만 원 별도, 연출료 150만 원 별도', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0196', at: '2026-12' } },
      { name: 'aT포레', light: '어두운 홀', area: '서초 양재', type: '컨벤션', desc: '양재시민의숲역과 연결된 어두운 톤 단독홀, 90분 간격', phone: '02-6300-2300', phoneSource: 'https://www.instagram.com/at_foret/', hallPrice: { meal: 85000, rental: 9000000, minGuests: 300, how: '꽃장식 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0002', at: '2026-12' } },
      { name: 'HW컨벤션', area: '종로', type: '컨벤션', desc: '인왕산 자락 컨벤션, 옛 AW컨벤션센터', phone: '02-396-7000', phoneSource: 'https://m.blog.naver.com/hwconvention/223077172427', hallPrice: { meal: 133000, rental: 21000000, minGuests: 200, how: '꽃장식 대관료 포함, 식대 9.3만~13.3만 원', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0010', at: '2026-12' } },
      { name: '북촌 유담헌', area: '종로', type: '한옥 웨딩', desc: '창경궁 옆 복합문화공간, 10~150명 한옥 스몰웨딩', phone: '02-515-9924', phoneSource: 'https://bcydh.modoo.ro/', hallPrice: { meal: 77000, rental: 4400000, minGuests: 10, how: '꽃장식 275만 원 별도, 연출료 110만 원 별도', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0264', at: '2026-12' } },
      { name: '비엔티컨벤션', light: '어두운 홀', area: '노원', type: '컨벤션', desc: '하계역 도보 5분, 어두운 톤 단독홀', phone: '02-978-9000', phoneSource: 'https://www.instagram.com/bntconvention/', hallPrice: { meal: 70000, rental: 6000000, minGuests: 200, how: '꽃장식 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0269', at: '2026-12' } },
      { name: '세인트메리엘', light: '밝은 홀·어두운 홀', area: '강남', type: '웨딩홀', desc: '강남역 도보 7분, 밝은 메리엘홀과 어두운 세인트홀', hallPrice: { meal: 98000, rental: 9800000, minGuests: 250, how: '꽃장식 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0296', at: '2026-12' } },
      { name: '더모임', light: '밝은 홀', area: '동대문', type: '하우스 웨딩', desc: '신설동역 앞 소규모 하우스 웨딩, 통창 채광', hallPrice: { meal: 70000, rental: 6000000, minGuests: 50, how: '꽃장식·연출료 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0129', at: '2026-12' } },
      { name: '은평한옥마을', area: '은평', type: '한옥 웨딩', desc: '30~80명 한옥 스몰웨딩, 하루 2팀', hallPrice: { meal: 80000, rental: 9800000, minGuests: 30, how: '꽃장식 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0405', at: '2026-12' } },
      { name: '플렌티컨벤션', area: '서초', type: '컨벤션', desc: '고속터미널 근처, 24m 버진로드와 미디어월', phone: '010-6575-1598', phoneSource: 'https://blog.naver.com/plentyconvention/224171605493', hallPrice: { meal: 100000, rental: 20000000, minGuests: 250, how: '꽃장식 800만 원 별도', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0502', at: '2026-12' } },
      { name: '루이비스컨벤션 중구점', area: '중', type: '컨벤션', desc: '언론사 건물 18층, 천고 8m 단독홀', hallPrice: { meal: 87000, rental: 9500000, minGuests: 300, how: '꽃장식 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0193', at: '2026-12' } },
      { name: '아리랑힐 호텔 동대문', area: '성북', type: '호텔 웨딩', desc: '성신여대입구역 도보 1분, 100명 내외 소규모 하우스 웨딩', phone: '02-925-6301', phoneSource: 'https://www.hotelahill.com/arirang-hill-hotel-home/arirang-hill-hotel-wedding-banquet/', hallPrice: { meal: 58000, rental: 1500000, minGuests: 100, how: '꽃장식 330만 원 별도', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0332', at: '2026-12' } },
      { name: '웨딩시티', area: '구로 신도림', type: '웨딩홀', desc: '신도림역, 컨셉이 다른 3개 홀과 주차 2,500대', phone: '02-2111-8888', phoneSource: 'https://www.tmwedding.co.kr/', hallPrice: { meal: 63000, rental: 8000000, minGuests: 220, how: '꽃장식 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0400', at: '2026-12' } },
      { name: '제이오스티엘', area: '구로', type: '웨딩홀', desc: '구로역 도보 2분, 클래식한 단독 티파니홀', hallPrice: { meal: 58000, rental: 3500000, minGuests: 150, how: '꽃장식 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0437', at: '2026-12' } },
    ],
  },
  {
    id: 'suwon',
    rated: true,
    title: '수원',
    items: [
      { name: '라마다플라자 수원호텔', light: '어두운 홀', site: 'https://www.ramadaplazasuwon.com/', area: '수원', type: '호텔 웨딩', desc: '경기도 후기 좋은 웨딩홀로 소개된 곳', phone: '031-230-0025', phoneSource: 'https://www.ramadaplazasuwon.com/view/viewLink.do?page=homepage%2FENG%2Fwedding%2Fgrand', hallPrice: { meal: 78000, rental: 2000000, minGuests: 50, how: '식대 7.8만~9.5만 원, 대관료 토파즈 200만~그랜드볼룸 600만 원부터', source: '더퍼스트홀 공개 정가', url: 'https://thewedd.com/', at: '2026-12' } },
      { name: '노보텔 앰배서더 수원', site: 'https://www.ambatel.com/novotel/suwon/ko/weddingList.do', area: '수원', type: '호텔 웨딩', desc: '수원역 인근 호텔 웨딩', phone: '031-547-6699', phoneSource: 'https://www.ambatel.com/novotel/suwon/ko/weddingList.do', hallPrice: { meal: 79000, rental: 6600000, minGuests: 250, how: '식대 7.9만~12.9만 원부터', source: '더퍼스트홀 공개 정가', url: 'https://thewedd.com/', at: '2026-12' } },
      { name: '더아리엘 수원', insta: 'theariel_wd', light: '밝은 홀', site: 'https://thearielsuwon.com/', area: '수원', type: '웨딩홀', desc: '경기도 후기 좋은 웨딩홀로 소개된 곳', phone: '031-214-9300', phoneSource: 'https://thearielsuwon.com/', hallPrice: { meal: 76000, rental: 8000000, minGuests: 250, source: '더퍼스트홀 공개 정가', url: 'https://thewedd.com/', at: '2026-12' } },
      { name: '호텔리츠컨벤션웨딩', site: 'http://lvfwedding.co.kr/', area: '수원', type: '컨벤션', desc: '화려한 꽃장식으로 언급되는 곳', light: '어두운 홀', phone: '031-231-9000', phoneSource: 'http://lvfwedding.co.kr/', hallPrice: { meal: 79000, rental: 7900000, minGuests: 150, how: '호텔라뷔포레 구 명칭(동일 식장), 출처별 식대 6.6만~7.9만 원·대관/꽃 490만~790만 원', source: '더퍼스트홀 공개 정가', url: 'https://thewedd.com/', at: '2026-12' } },
      { name: '호텔라뷔포레', insta: 'hotel.lavueforet.wedding', site: 'http://lvfwedding.co.kr/', area: '수원', type: '호텔 웨딩', desc: '수원 지역 호텔 웨딩홀', phone: '031-231-9000', phoneSource: 'http://lvfwedding.co.kr/', hallPrice: { meal: 79000, rental: 7900000, minGuests: 150, how: '출처별 식대 6.6만~7.9만 원, 대관·꽃 490만~790만 원', source: '더퍼스트홀 공개 정가', url: 'https://thewedd.com/', at: '2026-12' } },
      { name: '에뜨왈드포레', site: 'http://edforet.com/', area: '화성 (수원 인근)', type: '웨딩홀', desc: '수원 지역 인기 웨딩홀 목록에 오른 곳', phone: '031-267-0555', phoneSource: 'http://edforet.com/WeddingReservation', hallPrice: { meal: 77000, rental: 8000000, minGuests: 200, how: '꽃장식 380만 원 별도, 예식 간격 180분', source: '웨딩북 공개 정가', url: 'https://www.weddingbook.com/weddinghall/f8515e11-2377-11ee-a251-0ac98913430c', at: '2026-12' } },
 { name: '메리빌리아 더 프레스티지 수원', insta: 'marryvilia_theprestige', phone: '031-293-5579', phoneSource: 'https://marryviliatheprestige.com/', area: '수원 권선 수원역', type: '웨딩홀', desc: '2024년 9월 문을 연 송도 메리빌리아 계열 웨딩홀. 호텔식 컨벤션홀·가든홀 두 가지, 예식 간격 90분', light: '밝은 홀', facts: { parking: '600대' }, factSource: '다이렉트결혼준비 공개 정보', hallPrice: { meal: 120000, rental: 16500000, minGuests: 300, source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0204', at: '2026-12' } },
 { name: '노블레스웨딩컨벤션', insta: 'noblesse_7000', light: '밝은 홀·어두운 홀', phone: '031-215-7000', phoneSource: 'http://swed.co.kr/32', area: '수원 팔달', type: '컨벤션', desc: '웨딩 전용 단독 건물, 천고 7.5~12m. 홀마다 연회장·신부대기실이 한 층에 있어 동선이 편해요', facts: { parking: '1,500대 · 무료1.5시간' }, factSource: '다이렉트결혼준비 공개 정보', hallPrice: { meal: 79000, rental: 8400000, minGuests: 300, source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0308', at: '2026-12' } },
 { name: '파티움하우스 수원', light: '밝은 홀', phone: '031-221-3434', phoneSource: 'https://www.instagram.com/p/DgoVSlYErX9/', area: '수원 팔달 인계동', type: '웨딩홀', desc: '수원시청역 1분 거리, 연회장이 3곳이라 하객이 섞이지 않아요', facts: { parking: '2,000대 · 무료2시간' }, factSource: '다이렉트결혼준비 공개 정보', hallPrice: { meal: 72000, rental: 7000000, minGuests: 200, source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0485', at: '2026-12' } },
 { name: '더마레보 호텔&웨딩', phone: '031-202-3773', phoneSource: 'https://the-marevo.com/?module=Html&action=SiteComp&sSubNo=2', area: '수원 영통', type: '호텔 웨딩', desc: '빌라드지디 본사가 운영하는 호텔 웨딩, 수인분당선 영통역 인근 스카이라인 하우스웨딩', light: '밝은 홀', hallPrice: { meal: 93000, rental: 8000000, minGuests: 250, how: '식대 93,000원~150,000원, 연출료 250만 원·꽃장식 650만 원 별도', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0127', at: '2026-12' } },
 { name: '호텔 앙코르 이비스 앰배서더 수원', insta: 'hotelencore_ibis', phone: '031-230-5500', phoneSource: 'https://encorehotel.co.kr/', area: '수원 팔달 권선동', type: '호텔 웨딩', desc: '수원시청역 도보 2분 단독홀. 15층 통유리 베르사이유홀, 버진로드 35m', facts: { parking: '450대 · 무료(2시간)' }, factSource: '다이렉트결혼준비 공개 정보', hallPrice: { meal: 110000, rental: 15000000, minGuests: 300, source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0531', at: '2026-12' } },
 { name: '수원WI컨벤션', light: '밝은 홀', phone: '031-241-6000', phoneSource: 'http://wiconvention.co.kr/weddingreservation', area: '수원 팔달 월드컵경기장', type: '컨벤션', desc: '월드컵경기장 안, 주차 2,500대. 화려한 W홀과 내추럴한 I홀 두 가지', facts: { parking: '2,500대 · 무료(2시간), 유료(300원/10분)' }, factSource: '다이렉트결혼준비 공개 정보', hallPrice: { meal: 74000, rental: 6500000, minGuests: 300, how: '홀별 대관료 650만·700만 원', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0306', at: '2026-12' } },
 { name: '파티웨딩유 수원', phone: '031-297-1000', phoneSource: 'https://www.instagram.com/p/DGkKCHyzEla/', area: '수원 권선 수원역', type: '웨딩홀', desc: '수원역 역세권 단독 건물·단독홀, 궁중한정식 12찬+세미뷔페', facts: { parking: '700대' }, factSource: '다이렉트결혼준비 공개 정보', hallPrice: { meal: 77000, rental: 7700000, minGuests: 200, source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0318', at: '2026-12' } },
 { name: '디에스컨벤션웨딩', phone: '031-227-8000', phoneSource: 'https://m.blog.naver.com/edulabright/223621236752', area: '수원 팔달 서호공원', type: '컨벤션', desc: '서호공원 안 단독홀, 샹들리에와 파스텔톤 꽃장식', hallPrice: { meal: 69000, rental: 7000000, minGuests: 80, source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0312', at: '2026-12' } },
 { name: '마이어스파티웨딩', phone: '0507-1402-5500', phoneSource: 'https://m.blog.naver.com/lyj9699/224311833565', area: '수원 권선 버스터미널', type: '웨딩홀', desc: '수원버스터미널 2~4층이라 지방 하객 오기 편하고 동시 주차 1,000대', facts: { parking: '1,000대 · 무료(2시간), 유료(1,500원/30분)' }, factSource: '다이렉트결혼준비 공개 정보', hallPrice: { meal: 65000, rental: 6000000, minGuests: 200, source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0315', at: '2026-12' } },
 { name: '라온몽드', insta: 'raonmonde_housewedding', light: '밝은 홀', phone: '010-7351-0321', phoneSource: 'https://www.instagram.com/p/CQu1jXvJv1H/', area: '수원 장안', type: '하우스 웨딩', desc: '50~200명 소규모 하우스웨딩 단독홀, 4시간 대관', facts: { parking: '100대' }, factSource: '다이렉트결혼준비 공개 정보', hallPrice: { meal: 65000, rental: 5000000, minGuests: 50, how: '식대 65,000원~75,000원', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0313', at: '2026-12' } },
 { name: '코트야드 메리어트 수원', insta: 'courtyardsuwon', phone: '031-267-6762', phoneSource: 'https://www.marriott.com/ko/offers/2026-wedding-promotion-OFF-177591/selcw-courtyard-suwon', area: '수원 영통 광교', type: '호텔 웨딩', desc: '광교호수공원 옆 호텔, 하루 한 번 예식으로 프라이빗하게 진행', facts: { parking: '128대 · 무료3시간' }, factSource: '다이렉트결혼준비 공개 정보', hallPrice: { meal: 75000, rental: 0, minGuests: 30, how: '식대 75,000원~115,000원, 대관료 없음, 생화 장식 400만 원 별도', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0470', at: '2026-12' } },
      { name: 'SY컨벤션웨딩홀', area: '수원', type: '컨벤션', desc: '2024년 4월 오픈한 9층 단독 베뉴, 천고 10m 가든 웨딩 콘셉트, 90분 예식', phone: '031-206-6660', phoneSource: 'https://www.instagram.com/syconvention/reels/', hallPrice: { meal: 84000, rental: 9900000, minGuests: 200, how: '꽃장식 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0023', at: '2026-12' } },
      { name: '수원 경기교총 웨딩하우스', area: '수원', type: '웨딩홀', desc: '일반인도 이용 가능한 교총 웨딩홀, 높은 천고의 베네치아홀', phone: '031-256-0700', phoneSource: 'https://m.blog.naver.com/gcwedding00/223821778513', hallPrice: { meal: 75000, rental: 7600000, minGuests: 250, how: '꽃장식·연출료 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0307', at: '2026-12' } },
      { name: '라마다 프라자 수원 호텔', area: '수원 팔달', type: '호텔 웨딩', desc: '중부대로 호텔 웨딩, 높은 천고의 연회장', hallPrice: { meal: 78000, rental: 6000000, minGuests: 50, how: '꽃장식 650만 원 별도, 식대 7.8만~9.5만 원', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0163', at: '2026-12' } },
    ],
  },
  {
    id: 'seongnam',
    rated: true,
    title: '성남·분당·판교',
    items: [
      { name: '라온제나 분당', insta: 'laonzena_bundang', site: 'https://xn--910b48b72frwh73lz1c.com/', area: '성남 야탑', type: '웨딩홀', desc: '교통이 좋고 홀이 예쁘다는 평가를 받는 곳', phone: '031-705-1133', phoneSource: 'https://xn--910b48b72frwh73lz1c.com/', hallPrice: { meal: 70000, rental: 7000000, minGuests: 250, source: '더퍼스트홀 공개 정가', url: 'https://thewedd.com/', at: '2026-12' } },
      { name: '판교 W스퀘어', insta: 'w_square_convention_', site: 'https://w-square.kr/', area: '성남 판교', type: '웨딩홀', desc: '판교역 인근으로 접근성이 좋은 곳', light: '밝은 홀', phone: '031-703-0116', phoneSource: 'https://w-square.kr/', hallPrice: { meal: 59000, rental: 5000000, minGuests: 150, how: '식대 5.9만~7.9만 원, 대관료 장식 포함 500만~800만 원부터', source: '한국소비자원 참가격', url: 'https://www.weddingnote.co.kr/halls/gyeonggi/w-square-convention', at: '2026-12' } },
      { name: '앤디쉬 그래비티 서울 판교', insta: 'gravity_josunseoulpangyo', site: 'https://grp.josunhotel.com/meeting/wedding.do', area: '성남 판교', type: '호텔 웨딩', desc: '판교의 호텔 웨딩', phone: '031-539-4800', phoneSource: 'https://grp.josunhotel.com/meeting/wedding.do', hallPrice: { meal: 0, rental: 10190000, minGuests: 32, how: '32명 기준 대관·연출·꽃장식·식사를 합친 스몰웨딩 견적, 수용 32~52명', source: '네이버 블로그 공개 견적', url: 'https://blog.naver.com/oding1623/224315883093', at: '2026-12' } },
      { name: '아연당', site: 'http://www.ayeondang.com/', area: '성남 판교 백현동', type: '한옥 웨딩', desc: '숲길 안에 자리한 퓨전 한옥 웨딩 베뉴', phone: '031-709-8094', phoneSource: 'http://www.ayeondang.com/', hallPrice: { meal: 99000, rental: 9900000, minGuests: 100, how: '꽃장식 880만 원 별도, 예식 간격 240분', source: '웨딩북 공개 정가', url: 'https://www.weddingbook.com/weddinghall/7bd1bdeb-8b9e-11ef-9d4f-023379a10fd2', at: '2026-12' } },
      { name: '더블트리 바이 힐튼 서울 판교', area: '성남', type: '호텔 웨딩', desc: '판교 힐튼 계열 호텔, 공간을 3개로 나눠 쓰는 연회장', phone: '031-678-5549', phoneSource: 'https://www.instagram.com/p/DPQgbmdj7KN/', hallPrice: { meal: 143000, rental: 0, minGuests: 250, how: '꽃장식 1,760만 원 별도, 연출료 880만 원 별도, 식대 14.3만~17.6만 원', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0134', at: '2026-12' } },
      { name: '동서울웨딩컨벤션', area: '성남', type: '컨벤션', desc: '동서울대학교 안 단독홀, 가천대역 셔틀버스·주차 약 1,200대', phone: '031-721-6700', phoneSource: 'http://dswedding.co.kr/Location', hallPrice: { meal: 67000, rental: 6000000, minGuests: 150, how: '꽃장식 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0157', at: '2026-12' } },
      { name: '더 바실리움', light: '밝은 홀', area: '성남', type: '웨딩홀', desc: '천고 10m 단독홀, 숲 콘셉트의 화사한 분위기(구 코리아디자인센터)', phone: '031-788-7070', phoneSource: 'http://thebasilium.co.kr/', hallPrice: { meal: 80000, rental: 9000000, minGuests: 250, how: '꽃장식 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0266', at: '2026-12' } },
      { name: 'W힐스컨벤션', area: '성남 분당', type: '컨벤션', desc: '야탑역 도보 2분, 성남터미널 건물의 단독홀 웨딩홀', phone: '031-725-2000', phoneSource: 'https://m.blog.naver.com/w-hills/222757894299', hallPrice: { meal: 69000, rental: 7000000, minGuests: 200, how: '꽃장식·연출료 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0026', at: '2026-12' } },
      { name: '분당앤스퀘어', area: '성남 분당', type: '웨딩홀', desc: '샹들리에가 있는 클래식한 2개 홀, 수인분당선 역세권', hallPrice: { meal: 70000, rental: 7500000, minGuests: 150, how: '꽃장식·연출료 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0265', at: '2026-12' } },
      { name: '플로렌스 위례점', area: '성남 위례', type: '스몰 웨딩', desc: '단독홀 스몰웨딩 장소, 직계가족 행사부터 100명 규모까지', hallPrice: { meal: 50000, rental: 990000, minGuests: 40, how: '꽃장식(생화) 대관료 포함, 세미뷔페', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0510', at: '2026-12' } },
    ],
  },
  {
    id: 'goyang',
    rated: true,
    title: '고양·일산',
    note: '다이렉트결혼준비 카페·공개 블로그 후기에서 자주 언급되는 일산 웨딩홀이에요.',
    items: [
      { name: '웨스턴빌리프', site: 'https://westernbelief.kr/', area: '고양 일산', type: '채플·가든 하우스', desc: '카페 투어 후기에서 일산 인기 홀로 꼽히는 9층 단독홀(200석). 120분 간격으로 운영하고 계절 생화로 홀을 꾸며요', light: '밝은 홀', phone: '031-815-8588', phoneSource: 'https://westernbelief.kr/', hallPrice: { meal: 60000, rental: 2000000, minGuests: 250, how: '식대 6만~7.5만 원부터, 대관료 연출료 포함', source: '한국소비자원 참가격', url: 'https://www.weddingnote.co.kr/halls/gyeonggi/weseuteonbilripeu-weddinghall', at: '2026-12' } },
      { name: '더테라스 웨딩&파티', insta: 'the.terrace.wedding.and.party', light: '밝은 홀·야외', site: 'http://www.theterrace.co/', area: '고양 일산 백석', type: '루프탑·야외 웨딩', desc: '카페에서 야외웨딩 후보로 자주 언급되는 루프탑 가든 베뉴. 4~6월·9~10월은 야외, 그 밖의 달은 테라스가 보이는 실내에서 예식을 올려요', phone: '031-905-1001', phoneSource: 'http://www.theterrace.co/', hallPrice: { meal: 65000, rental: 2000000, minGuests: 200, how: '꽃장식 650만 원 별도', source: '웨딩북 공개 정가', url: 'https://www.weddingbook.com/weddinghall/38641931-f64d-11e5-b038-0afd0b3d84dd', at: '2026-12' } },
      { name: '엠시티웨딩컨벤션', insta: 'mctwed_convention', phone: '0507-1444-9005', phoneSource: 'https://www.instagram.com/p/DJZAS4lSh57/', area: '고양 일산 장항', type: '컨벤션', desc: '카페 웨딩홀 목록에 오른 일산 단독 웨딩홀. 한상차림 연회와 높은 층고로 소개돼요', hallPrice: { meal: 60000, rental: 5000000, minGuests: 200, how: '꽃장식 대관료 포함, 예식 간격 70분', source: '웨딩북 공개 정가', url: 'https://www.weddingbook.com/weddinghall/004d73ca-cc1a-11e6-93b9-0abe8d4f74d3', at: '2026-12' } },
      { name: '소노캄 고양', light: '야외', area: '고양', type: '호텔 웨딩', desc: '일산 대화역 인근 호텔(구 엠블호텔), 크리스탈볼룸과 소규모 테라스 웨딩', phone: '031-927-7721', phoneSource: 'https://www.instagram.com/reel/C7c-OGoP233/', hallPrice: { meal: 90000, rental: 0, minGuests: 20, how: '꽃장식 880만 원 별도, 연출료 450만 원 별도, 식대 9만~12만 원', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0302', at: '2026-12' } },
      { name: '킨텍스 신세계 그래머시', area: '고양', type: '컨벤션', desc: '킨텍스 안 웨딩홀, 800명 그랜드볼룸과 소규모 라벤더홀, 신세계푸드 운영', hallPrice: { meal: 70000, rental: 3300000, minGuests: 50, how: '꽃장식 440만 원 별도, 식대 7만~11만 원', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0474', at: '2026-12' } },
      { name: '천년컨벤션웨딩홀', light: '밝은 홀', area: '고양', type: '컨벤션', desc: '화이트 톤 그리다홀과 클래식한 미엘홀, 연회장 최대 1,600명', phone: '031-811-7000', phoneSource: 'https://www.cnilsan.com/page/page30', hallPrice: { meal: 60000, rental: 1800000, minGuests: 100, how: '꽃장식 대관료 포함, 조화 장식', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0448', at: '2026-12' } },
      { name: '일산 베네치아 웨딩&뷔페', area: '고양 화정', type: '웨딩홀', desc: '화정역 1번 출구 앞, 층고 10m 클래식 예식홀', hallPrice: { meal: 53000, rental: 3000000, minGuests: 200, how: '꽃장식 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0428', at: '2026-12' } },
    ],
  },
  {
    id: 'yongin',
    rated: true,
    title: '용인',
    note: '다이렉트결혼준비가 공개한 "용인 대표 웨딩홀 TOP 5"와 카페 후기에서 확인한 곳이에요.',
    items: [
      { name: '아이티컨벤션', insta: 'itconvention', site: 'https://www.itconvention.co.kr/', area: '용인 기흥', type: '컨벤션', desc: '다이렉트결혼준비 "용인 대표 웨딩홀 TOP 5"에 첫 번째로 소개된 대형 컨벤션. 아모르홀·그레이스홀 두 개 홀 운영', phone: '031-255-7000', phoneSource: 'http://www.itconvention.co.kr/', hallPrice: { meal: 70000, rental: 8000000, minGuests: 200, how: '꽃장식 대관료 포함, 예식 간격 70분', source: '웨딩북 공개 정가', url: 'https://www.weddingbook.com/weddinghall/7ffbee91-20a5-11e6-93b9-0abe8d4f74d3', at: '2026-12' } },
      { name: '페이지웨딩&파티', light: '밝은 홀·야외', site: 'https://www.pagewedding.com/', area: '용인 처인', type: '가든·하우스 웨딩', desc: '같은 글에서 하우스웨딩으로 소개된 곳. 모던홀·클래식홀·가든홀 세 개 홀과 야외 예식 공간이 있어요', phone: '031-338-9611', phoneSource: 'https://www.pagewedding.com/', hallPrice: { meal: 68000, rental: 7500000, minGuests: 250, how: '모던홀 기준, 꽃장식 대관료 포함, 비피크 시간 150명 가능 후기 있음', source: '웨딩북 공개 정가', url: 'https://www.weddingbook.com/weddinghall/692ba865-7d82-11e7-93b9-0abe8d4f74d3', at: '2026-12' } },
      { name: 'ICT밸리컨벤션', site: 'https://www.ictconvention.co.kr/', area: '용인 기흥', type: '컨벤션', desc: '같은 글에서 LED 대형 스크린과 1,300대 주차로 소개된 컨벤션. 기흥역과 가까워요', phone: '031-630-3600', phoneSource: 'https://www.ictconvention.co.kr/', hallPrice: { meal: 68000, rental: 6500000, minGuests: 200, how: '식대 6.8만~7.3만 원, 대관료 650만~790만 원부터', source: 'EmojiSave 공개 정가', url: 'https://emojisave.com/ko/wedding/ictbaelrikeonbensyeon-e1d8', at: '2026-12' } },
      { name: '누에바파밀리아', insta: 'nuevafamilia.official', site: 'https://nuevafamilia.co.kr/', area: '용인 수지', type: '하우스 가든 웨딩', desc: '같은 글에서 가든웨딩으로 소개된 단독 하우스 베뉴. 자연광과 단독홀, 바비큐 옵션이 있어요', light: '밝은 홀', phone: '031-266-7772', phoneSource: 'https://nuevafamilia.co.kr/', hallPrice: { meal: 85000, rental: 6600000, minGuests: 100, how: '꽃장식 300만 원 별도, 예식 간격 210분', source: '웨딩북 공개 정가', url: 'https://www.weddingbook.com/weddinghall/6d4ed86f-c7c9-11ed-a251-0ac98913430c', at: '2026-12' } },
      { name: '하우스 오브 더 라비다', light: '야외', area: '용인', type: '하우스 웨딩', desc: '수원IC 인근 숲속 실내·야외 하우스 웨딩, 3시간 대관', phone: '031-283-7676', phoneSource: 'http://www.lavidahouse.com/main123', hallPrice: { meal: 68000, rental: 10000000, minGuests: 70, how: '꽃장식 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0165', at: '2026-12' } },
    ],
  },
  {
    id: 'anyang',
    rated: true,
    title: '안양·평촌',
    note: '다이렉트결혼준비 카페 후기에서 안양·평촌 후보로 자주 오르는 곳이에요.',
    items: [
      { name: '더파티움 안양', insta: 'thepartyum_anyang', site: 'https://www.thepartyumanyang.com/', area: '안양 평촌', type: '하이엔드 웨딩홀', desc: '카페 후기에서 안양 인기 홀로 자주 언급되는 곳. 밝은 라포레홀과 어두운 브리에홀이 있고 평촌역 도보 2분이에요', light: '밝은 홀·어두운 홀', phone: '031-731-5000', phoneSource: 'https://thepartyumanyang.com/', hallPrice: { meal: 90000, rental: 7500000, minGuests: 200, how: '컨벤션홀 보증 300명, 출처별 식대 9만~9.5만 원', source: '신부야 견적 안내', url: 'https://test.sinbuya.com/product/details/9978', at: '2026-12' } },
      { name: '빌라드지디 안양', insta: 'villadegd_anyang', site: 'http://anyangvilladegd.com/', area: '안양', type: '하우스 웨딩', desc: '카페 후기에서 안양 후보로 오르는 빌라드지디 지점. 갤러리아홀·크리스탈캐슬홀 두 개 홀을 운영해요', phone: '031-382-3838', phoneSource: 'http://anyangvilladegd.com/', hallPrice: { meal: 97000, rental: 19000000, minGuests: 200, how: '꽃장식 대관료 포함, 예식 간격 70분', source: '웨딩북 공개 정가', url: 'https://www.weddingbook.com/weddinghall/18ece671-fc82-11ee-9a7b-023379a10fd2', at: '2026-12' } },
      { name: '웨딩그룹위더스 안양', light: '밝은 홀', area: '안양', type: '웨딩홀', desc: '명학역 인근 웨딩 단독 건물, 밝은 벨라홀과 호텔식 메리엘홀', phone: '031-468-6600', phoneSource: 'https://www.instagram.com/withus_wedding_ay/', hallPrice: { meal: 88000, rental: 10500000, minGuests: 300, how: '꽃장식 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0393', at: '2026-12' } },
      { name: '파티오벨라', area: '안양', type: '웨딩홀', desc: '범계역 인근 단독홀, 2023년 2월 오픈(구 안양노블레스웨딩)', phone: '031-386-0077', phoneSource: 'https://patiobella.com/35', hallPrice: { meal: 88000, rental: 11000000, minGuests: 250, how: '꽃장식 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0484', at: '2026-12' } },
    ],
  },
  {
    id: 'bucheon',
    rated: true,
    title: '부천',
    note: '다이렉트결혼준비가 공개한 "부천 웨딩홀 3대장" 글에서 확인한 곳이에요.',
    items: [
      { name: 'MJ컨벤션', insta: 'mjconvention_', site: 'https://mjcon.co.kr/', area: '부천 소사', type: '컨벤션', desc: '다이렉트결혼준비 "부천 웨딩홀 3대장" 중 한 곳(부천 MJ컨벤션). 모던한 인테리어와 큰 연회장, 조명 연출로 소개돼요', phone: '032-347-5500', phoneSource: 'https://mjcon.co.kr/', hallPrice: { meal: 79000, rental: 7900000, minGuests: 300, how: '그랜드볼룸·다이너스티홀·파티오볼룸 같은 대관료, 뷔페', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0257', at: '2026-12' } },
      { name: '라비에벨 컨벤션', insta: 'lbwedding_', site: 'https://www.lbwedding.co.kr/', area: '부천 상동', type: '컨벤션', desc: '같은 글의 3대장 중 한 곳. 14m 천장고 오페라홀 단독홀과 별빛 연출이 특징이에요', light: '어두운 홀', phone: '032-325-2000', phoneSource: 'https://www.lbwedding.co.kr/', hallPrice: { meal: 85000, rental: 9900000, minGuests: 200, how: '오페라홀 기준, 뷔페, 주차 무료 2시간', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0259', at: '2026-12' } },
      { name: '소풍컨벤션', insta: 'sopoong_wedding', site: 'https://sopoongwedding.co.kr/', area: '부천 상동', type: '대형 컨벤션', desc: '같은 글의 3대장 중 한 곳. 11m 천장고 베일리홀과 라온제나홀을 운영하고 상동역과 가까워요', light: '밝은 홀', phone: '032-624-7777', phoneSource: 'https://sopoongwedding.co.kr/', hallPrice: { meal: 72000, rental: 6000000, minGuests: 300, how: '홀별 식대 7.2만~9만 원, 대관료 600만~900만 원부터', source: '신부야 견적 안내', url: 'https://test.sinbuya.com/product/details/8785', at: '2026-12' } },
      { name: '부천채림웨딩홀', light: '밝은 홀', area: '부천', type: '웨딩홀', desc: '부천역 바로 앞 단독홀, 밝은 가든 콘셉트, 주차 약 400대', phone: '032-228-8000', phoneSource: 'https://www.chaerimwedding.com/notice/550', hallPrice: { meal: 67000, rental: 7500000, minGuests: 200, how: '꽃장식 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0261', at: '2026-12' } },
    ],
  },
  {
    id: 'outdoor',
    title: '야외·가든 웨딩 (경기)',
    note: '경기관광공사가 소개한 도내 결혼식 명소예요.',
    items: [
      { name: '퍼스트가든', insta: 'firstgarden_official', light: '밝은 홀·야외', site: 'http://wedding.firstgarden.co.kr/', area: '파주', type: '가든 웨딩', desc: '테마정원이 있는 복합문화공간. 소규모부터 최대 500명까지, 실내홀(가우디움홀)도 있음', phone: '031-957-6861', phoneSource: 'http://wedding.firstgarden.co.kr/', hallPrice: { meal: 77000, rental: 4400000, minGuests: 200, how: '꽃장식 500만 원 별도, 뷔페', source: '웨딩북 공개 정가', url: 'https://www.weddingbook.com/weddinghall/27af9b2b-e3e8-11e8-ab42-020502fcb5d0', at: '2026-12' } },
      { name: '라비돌호텔&리조트', insta: 'laviedor_', site: 'https://www.laviedor.com/', area: '화성', type: '가든 웨딩', desc: '호텔과 연회장을 갖춘 가든 웨딩, 대규모 무료 주차', phone: '031-350-4809', phoneSource: 'https://ggtour.or.kr/recommend-travel/visit/aa1864aa-a8bc-4eec-b6cf-b83bbd1ee1f5', hallPrice: { meal: 98000, rental: 7000000, minGuests: 200, how: '꽃장식 380만 원 별도, 예식 간격 180분', source: '웨딩북 공개 정가', url: 'https://www.weddingbook.com/weddinghall/1bb36d1c-d6dd-11ee-9a7b-023379a10fd2', at: '2026-12' } },
      { name: '프라움웨딩', insta: 'praum__wedding', light: '밝은 홀·야외', site: 'https://www.praum.co.kr/', area: '남양주', type: '하우스 웨딩', desc: '남한강 전망, 최대 400명. 야외 유리온실이 있어 우천 시에도 진행 가능', phone: '010-9562-7009', phoneSource: 'https://litt.ly/praum__wedding', hallPrice: { meal: 89000, rental: 8000000, minGuests: 50, how: '꽃장식 630만 원 별도, 예식 간격 240분', source: '웨딩북 공개 정가', url: 'https://www.weddingbook.com/weddinghall/d3000364-eb7d-11eb-9a98-0ab3aefe6e38', at: '2026-12' } },
      { name: '아델라한옥', insta: 'adelahanok', site: 'https://adelahanok.com/', area: '양평', type: '한옥 웨딩', desc: '전통혼례부터 퓨전 웨딩까지 가능한 한옥', phone: '0507-1466-1909', phoneSource: 'https://ggtour.or.kr/recommend-travel/visit/aa1864aa-a8bc-4eec-b6cf-b83bbd1ee1f5', hallPrice: { meal: 65000, rental: 1500000, minGuests: 200, how: '2026년 견적, 식대 VAT 별도', source: '네이버 블로그 공개 견적', url: 'https://blog.naver.com/dduggul/224252488118', at: '2026-12' } },
    ],
  },
  {
    id: 'incheon',
    rated: true,
    title: '인천',
    items: [
 { name: '그레이스파티 인천점', insta: 'graceparty_ic', phone: '032-299-9000', phoneSource: 'http://www.gracepartyic.com/', area: '부평역', type: '웨딩홀', desc: '구 벨라루체 부평, 2025년 리모델링 후 재오픈한 조명이 화려한 단독홀(천고 8.5m·버진로드 23m)', light: '어두운 홀', facts: { parking: '1,000대 · 무료(2시간), 유료(1,000원/30분)' }, factSource: '다이렉트결혼준비 공개 정보', hallPrice: { meal: 90000, rental: 8000000, minGuests: 250, source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0218', at: '2026-12' } },
 { name: '인천웨스턴팰리스', insta: 'westernpalace', phone: '032-524-5000', phoneSource: 'https://www.westernpalacewedding.co.kr/', area: '부평 갈산역', type: '웨딩홀', desc: '2023년 9월 오픈, 갈산역 도보 2분. 어두운 웨스턴홀·밝은 팰리스홀', light: '밝은 홀·어두운 홀', facts: { parking: '1,500대' }, factSource: '다이렉트결혼준비 공개 정보', hallPrice: { meal: 78000, rental: 8000000, minGuests: 200, source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0424', at: '2026-12' } },
 { name: '부평빌라드마리', insta: 'villa_de_mariee_weddinghall', phone: '032-299-1004', phoneSource: 'http://www.villademr.com/about/location/', area: '부평', type: '웨딩홀', desc: '유러피안 스타일 르씨엘블루홀, 버진로드 25~27m·천고 8m (구 부평채원웨딩홀)', facts: { parking: '지상,지하 400대 · 무료(2시간), 외부주차장 400/무료(1시간)' }, factSource: '다이렉트결혼준비 공개 정보', hallPrice: { meal: 68000, rental: 6500000, minGuests: 150, source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0262', at: '2026-12' } },
 { name: '인천라페니체', insta: 'lafenice8600', phone: '032-523-8600', phoneSource: 'https://www.instagram.com/p/CdNDHX7Os3L/', area: '부평 현대부평몰', type: '웨딩홀', desc: '클래식한 휘장과 어두운 조명의 단독홀, 그랜드 피아노 무대', light: '어두운 홀', facts: { parking: '800대 · 무료(2시간), 유료(1,000원/10분)' }, factSource: '다이렉트결혼준비 공개 정보', hallPrice: { meal: 58000, rental: 3000000, minGuests: 200, source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0417', at: '2026-12' } },
 { name: '인천 삼산월드컨벤션센터', phone: '032-719-3301', phoneSource: 'https://www.instagram.com/samsanconvention/', area: '부평 삼산체육관', type: '컨벤션', desc: '삼산월드체육관 안 호텔식 단독홀, 동시 주차 1,000대', facts: { parking: '1,000대 · 무료(2시간), 유료(500원/30분)' }, factSource: '다이렉트결혼준비 공개 정보', hallPrice: { meal: 72000, rental: 5500000, minGuests: 300, source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0420', at: '2026-12' } },
 { name: '인천호텔카리스', insta: 'charishotel_wedding', light: '밝은 홀·어두운 홀', phone: '032-554-6400', phoneSource: 'http://www.hotelcharis.com/', area: '계양', type: '호텔 웨딩', desc: '호텔 안 오스카홀과 2024년 리뉴얼한 벨라지오가든홀 두 가지', facts: { parking: '600대' }, factSource: '다이렉트결혼준비 공개 정보', hallPrice: { meal: 44000, rental: 8000000, minGuests: 200, how: '식대 44,000원~77,000원', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0426', at: '2026-12' } },
 { name: '인천메리빌리아', light: '밝은 홀·어두운 홀', phone: '032-864-5500', phoneSource: 'https://www.marryvilia.co.kr/', area: '연수 송도', type: '웨딩홀', desc: '송도 트리플스트리트 단독 건물, 천고 10m. 보타닉홀·호텔식홀 두 가지, 주차 900대', facts: { parking: '900대' }, factSource: '다이렉트결혼준비 공개 정보', hallPrice: { meal: 90000, rental: 10000000, minGuests: 250, source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0419', at: '2026-12' } },
 { name: '쉐라톤 그랜드 인천 호텔', phone: '032-835-1142', phoneSource: 'https://www.marriott.com/ko/hotels/selgi-sheraton-grand-incheon-hotel/events/meetings/weddings/', area: '연수 송도', type: '호텔 웨딩', desc: '송도 컨벤시아 옆 호텔 단독홀, 코스 요리', facts: { parking: '2,000대 · 무료 3시간' }, factSource: '다이렉트결혼준비 공개 정보', hallPrice: { meal: 95000, rental: 9500000, minGuests: 150, how: '식대 95,000원~110,000원', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0320', at: '2026-12' } },
 { name: '라마다 송도 호텔', phone: '032-830-2300', phoneSource: 'https://www.instagram.com/ramadasongdo_wedding/', area: '연수 송도', type: '호텔 웨딩', desc: '특색 있는 3개 홀(그레이스가든·다빈치·르누와르)', facts: { parking: '600대 · 무료4시간' }, factSource: '다이렉트결혼준비 공개 정보', hallPrice: { meal: 38500, rental: 3000000, minGuests: 200, how: '식대 38,500원~60,000원, 홀별 대관료 300만·400만 원', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0416', at: '2026-12' } },
 { name: '홀리데이 인 인천 송도', insta: 'holidayinn_incheonsongdo', phone: '032-250-0308', phoneSource: 'https://pf.kakao.com/_jbeMxb', area: '연수 송도', type: '호텔 웨딩', desc: '하루 한 팀 단독 진행, 50~200명 규모', facts: { parking: '300대' }, factSource: '다이렉트결혼준비 공개 정보', hallPrice: { meal: 65000, rental: 5000000, minGuests: 50, how: '식대 65,000원~75,000원', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0536', at: '2026-12' } },
 { name: '그랜드 하얏트 인천', light: '야외', phone: '032-745-1234', phoneSource: 'https://www.hyatt.com/grand-hyatt/ko-KR/inche-grand-hyatt-incheon/weddings', area: '중구 영종도', type: '호텔 웨딩', desc: '높은 천고의 그랜드볼룸과 야외 가든 웨딩', hallPrice: { meal: 110000, rental: 5500000, minGuests: 30, how: '대관료 없음, 연출료 550만 원, 생화 1,650만 원 별도', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0064', at: '2026-12' } },
 { name: '인천그랜드오스티엄', light: '밝은 홀·어두운 홀·야외', phone: '032-227-5000', phoneSource: 'https://www.grandostium.co.kr/', area: '미추홀 문학경기장', type: '컨벤션', desc: '문학경기장역 3분, 호텔형·하우스·가든형 3개 홀, 주차 4,000대 이상', facts: { parking: '5,000대' }, factSource: '다이렉트결혼준비 공개 정보', hallPrice: { meal: 68000, rental: 5000000, minGuests: 250, how: '홀별 대관료 500만·650만 원', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0413', at: '2026-12' } },
 { name: '인천아레나파크웨딩', light: '어두운 홀·야외', phone: '032-225-2000', phoneSource: 'https://www.instagram.com/arenapark_wed/', area: '미추홀', type: '컨벤션', desc: '2022년 11월 오픈, 특수조명 홀과 테라스 가든, 주차 2,000대', facts: { parking: '2,000대' }, factSource: '다이렉트결혼준비 공개 정보', hallPrice: { meal: 67000, rental: 5900000, minGuests: 250, source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0422', at: '2026-12' } },
 { name: 'CN웨딩홀 주안점', phone: '0507-1432-6201', phoneSource: 'https://blog.naver.com/yurim2224/223266891991', area: '미추홀 주안', type: '웨딩홀', desc: '엘로이즈·오펠리스·사루비아 3개 홀, 넓은 신부대기실', hallPrice: { meal: 63000, rental: 3000000, minGuests: 150, how: '홀별 대관료 300만·400만·500만 원', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0005', at: '2026-12' } },
 { name: '인천아시아드웨딩컨벤션', phone: '032-765-6000', phoneSource: 'https://www.instagram.com/asiad6000/', area: '서구 아시아드경기장', type: '컨벤션', desc: '아시아드 주경기장 안 단독 건물, 모든 시설이 한 층', facts: { parking: '2,500대' }, factSource: '다이렉트결혼준비 공개 정보', hallPrice: { meal: 70000, rental: 5200000, minGuests: 250, how: '식대 70,000원~80,000원, 홀별 대관료 520만·600만·700만 원', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0423', at: '2026-12' } },
      { name: 'CN웨딩홀 계산점', light: '밝은 홀·어두운 홀', area: '계양', type: '웨딩홀', desc: '단독 건물, 어두운 홀 2개와 밝은 하우스 웨딩홀 2개, 주차 500대', phone: '032-546-0070', phoneSource: 'https://www.cngyesan.com/myreg/myreg1', hallPrice: { meal: 82000, rental: 11000000, minGuests: 200, how: '꽃장식 대관료 포함, 조화 장식', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0004', at: '2026-12' } },
      { name: '에스칼라디움웨딩홀', area: '부평', type: '웨딩홀', desc: '굴포천역과 바로 연결, 2025년 9월 리모델링한 단독홀, 버진로드 34m', phone: '032-503-1555', phoneSource: 'https://www.instagram.com/p/DJ0WOdHSCcQ/', hallPrice: { meal: 60000, rental: 5000000, minGuests: 250, how: '꽃장식 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0263', at: '2026-12' } },
      { name: '인천리움하우스웨딩', light: '야외', area: '중', type: '하우스 웨딩', desc: '한 팀 단독 180분 하우스 웨딩, 야외·실내 모두 가능', phone: '032-765-5252', phoneSource: 'https://riumhouse.com/invitation', hallPrice: { meal: 69300, rental: 3850000, minGuests: 150, how: '꽃장식 600만 원 부터 별도, 식대 6.93만~7.7만 원', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0418', at: '2026-12' } },
      { name: '인천그랜드하우스', area: '미추홀', type: '웨딩홀', desc: '주안역 바로 앞 통유리 건물, 2023년 리뉴얼(구 디팰리스웨딩홀)', phone: '032-437-9999', phoneSource: 'https://www.instagram.com/p/DFv6XZ_zp_8/', hallPrice: { meal: 63000, rental: 6000000, minGuests: 250, how: '꽃장식 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0414', at: '2026-12' } },
      { name: '경원재 바이 워커힐', light: '야외', area: '연수', type: '한옥 웨딩', desc: '송도 센트럴파크의 한옥 호텔, 전통혼례·야외 웨딩 가능, 하루 2회 예식', phone: '032-729-1101', phoneSource: 'https://www.gwjbywalkerhill.com/', hallPrice: { meal: 88000, rental: 7700000, minGuests: 80, how: '꽃장식 550만 원 별도, 식대 8.8만~12만 원', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0037', at: '2026-12' } },
      { name: '케이원 그레이스 가든홀', area: '남동', type: '하우스 웨딩', desc: '숲속 정원 분위기의 스몰 하우스 웨딩', phone: '032-812-7797', phoneSource: 'https://www.instagram.com/k1_gracegarden/', hallPrice: { meal: 65000, rental: 4000000, minGuests: 100, how: '꽃장식 대관료 포함', source: '다이렉트결혼준비 공개 견적', url: 'https://www.directwedding.co.kr/weddinghall/hall0462', at: '2026-12' } },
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
    note: '다이렉트결혼준비가 2026년 6~7월 실제 계약 데이터를 기준으로 발표한 BEST 목록에 오른 곳이에요. 목록 끝의 몇 곳은 후기가 많고 공식 채널로 확인한 곳을 더한 거예요.',
    items: [
      { name: '루미에스튜디오', insta: 'lumierestudio_02.511.5491', desc: '강남 역삼에 있는 웨딩 촬영 스튜디오예요. 다이렉트결혼준비 BEST 목록에 올랐어요. 기본 상품 공개가는 130만 원부터예요.', phone: '02-511-5491', phoneSource: 'http://lumierestudio.co.kr/about', area: '강남 역삼', estimate: { amount: 1300000, per: 'total', how: '스튜디오 촬영 기본 상품 공개가부터', source: '웨딩톡 참가격·아이웨딩 공개가 https://weddingtalk.kr/wiki/c/studio', at: '2026-12', min: true } }, { name: '메리드하우스', desc: '강남 역삼에 있는 웨딩 촬영 스튜디오예요. 다이렉트결혼준비 BEST 목록에 올랐어요. 기본 상품 공개가는 130만 원부터예요.', phone: '02-548-7774', phoneSource: 'https://www.instagram.com/marriedhaus/', area: '강남 역삼', estimate: { amount: 1300000, per: 'total', how: '스튜디오 촬영 기본 상품 공개가부터', source: '웨딩톡 참가격·아이웨딩 공개가 https://weddingtalk.kr/wiki/c/studio', at: '2026-12', min: true } }, { name: '어바웃제인', desc: '서초 내곡에 있는 웨딩 촬영 스튜디오예요. 다이렉트결혼준비 BEST 목록에 올랐어요. 기본 상품 공개가는 108만 원부터예요. 프라이빗한 단독 공간에서 촬영하는 스튜디오로 알려져 있어요.', area: '서초 내곡', estimate: { amount: 1080000, per: 'total', how: '스튜디오 촬영 기본 상품 공개가부터', source: '웨딩톡 아이웨딩 공개가 https://weddingtalk.kr/wiki/c/studio', at: '2026-12', min: true } }, { name: '에밀리스튜디오', desc: '강남 역삼에 있는 웨딩 촬영 스튜디오예요. 다이렉트결혼준비 BEST 목록에 올랐어요. 기본 상품 공개가는 132만 원부터예요.', phone: '02-552-2024', phoneSource: 'https://www.instagram.com/studio___emily/', area: '강남 역삼', estimate: { amount: 1320000, per: 'total', how: '스튜디오 촬영 기본 상품 공개가부터', source: '웨딩톡 참가격 공개가 https://weddingtalk.kr/wiki/c/studio', at: '2026-12', min: true } },
      { name: '피아 스튜디오', insta: 'fia_studio_', desc: '강남 논현에 있는 웨딩 촬영 스튜디오예요. 다이렉트결혼준비 BEST 목록에 올랐어요. 기본 상품 공개가는 120만 원부터예요.', phone: '070-4944-1235', phoneSource: 'http://studiofia.com/', area: '강남 논현', estimate: { amount: 1200000, per: 'total', how: '스튜디오 촬영 기본 상품 공개가부터', source: '웨딩톡 참가격·아이웨딩 공개가 https://weddingtalk.kr/wiki/c/studio', at: '2026-12', min: true } }, { name: '더청담 스튜디오', insta: 'thechungdam_official', desc: '강남 청담에 있는 웨딩 촬영 스튜디오예요. 다이렉트결혼준비 BEST 목록에 올랐어요. 기본 상품 공개가는 107만 원부터예요.', phone: '0507-1471-2350', phoneSource: 'https://thefirstwedding.com/studio/?idx=291', area: '강남 청담', estimate: { amount: 1070000, per: 'total', how: '스튜디오 촬영 기본 상품 공개가부터', source: '웨딩톡 참가격 공개가 https://weddingtalk.kr/wiki/c/studio', at: '2026-12', min: true } }, { name: '더브라이드', insta: 'allthat_thebride', desc: '송파 오금로에 있는 웨딩 촬영 스튜디오예요. 다이렉트결혼준비 BEST 목록에 올랐어요. 기본 상품 공개가는 114만 원부터예요.', phone: '0507-1344-4377', phoneSource: 'https://blog.naver.com/yes_shoong/224144845806', area: '송파 오금로', estimate: { amount: 1140000, per: 'total', how: '스튜디오 촬영 기본 상품 공개가부터', source: '웨딩톡 참가격·아이웨딩 공개가 https://weddingtalk.kr/wiki/c/studio', at: '2026-12', min: true } }, { name: '가을스튜디오', insta: 'gaeul_studio', desc: '송파에 있는 웨딩 촬영 스튜디오예요. 다이렉트결혼준비 BEST 목록에 올랐어요. 기본 상품 공개가는 101만 원부터예요.', phone: '02-417-4321', phoneSource: 'https://blog.naver.com/soo-manager/223927389544?viewType=pc', area: '송파', estimate: { amount: 1010000, per: 'total', how: '스튜디오 촬영 기본 상품 공개가부터', source: '웨딩톡 참가격·아이웨딩 공개가 https://weddingtalk.kr/wiki/c/studio', at: '2026-12', min: true } }, { name: '어반스튜디오', insta: 'urbanstudio_official', desc: '강남 신사에 있는 웨딩 촬영 스튜디오예요. 다이렉트결혼준비 BEST 목록에 올랐어요. 기본 상품 공개가는 104만 원부터예요.', phone: '02-547-3570', phoneSource: 'https://www.instagram.com/p/BOgv2IigmNU/', area: '강남 신사', estimate: { amount: 1040000, per: 'total', how: '스튜디오 촬영 기본 상품 공개가부터', source: '웨딩톡 참가격·아이웨딩 공개가 https://weddingtalk.kr/wiki/c/studio', at: '2026-12', min: true } },
      { name: 'ST정우스튜디오', insta: 'stjungwoo_studio', phone: '02-511-0901', phoneSource: 'https://stjungwoo.co.kr/', area: '강남 청담 (선릉로148길)', desc: '여러 촬영 브랜드를 함께 운영하는 토탈 웨딩 스튜디오예요. 리허설 촬영과 셀프웨딩·리마인드 촬영도 해요.' },
      { name: '구호스튜디오', insta: 'kuho_studio', phone: '02-518-5282', phoneSource: 'https://www.instagram.com/p/CHkOF94jzLv/', area: '성동 성수', desc: '형식적인 연출보다 인물 중심의 자연스러운 사진을 추구한다고 소개하는 리허설·본식 스튜디오예요.' },
    ].map((p) => ({ ...p, type: '웨딩 스튜디오' })),
  },
  {
    id: 'dress',
    title: '드레스',
    note: '다이렉트결혼준비가 발표한 BEST 목록의 드레스 부문(BEST 13)에 오른 곳에, 공식 채널로 확인한 청담 드레스샵을 더했어요. 상담 전화는 업체 공식 홈페이지·공식 채널에 적힌 번호만 넣었어요.',
    items: [
      { name: '메라키웨딩', insta: 'merakiwedding_official', desc: '강남 논현에 있는 웨딩드레스 샵이에요. 다이렉트결혼준비 BEST 목록에 올랐어요. 기본 상품 공개가는 97만 원부터예요.', phone: '0507-1331-4774', phoneSource: 'https://blog.naver.com/s__ui-n/223424022443', area: '강남 논현', type: '웨딩드레스', estimate: { amount: 970000, per: 'total', how: '드레스 기본 상품 공개가부터', source: '웨딩톡 참가격·아이웨딩 공개가 https://weddingtalk.kr/wiki/c/dress', at: '2026-12', min: true } },
      {
        name: '모니카블랑쉬', insta: 'monicablanche_official', area: '강남 청담',
        type: '웨딩드레스',
        desc: '같은 BEST 13곳. 청담에서 수입·자체 제작 드레스를 함께 대여하는 샵이에요.',
        phone: '02-3445-3444',
        phoneSource: 'https://www.monicablanche.com/',
        estimate: { amount: 800000, per: 'total', how: '드레스 기본 상품 공개가부터', source: '웨딩톡 참가격·아이웨딩 공개가 https://weddingtalk.kr/wiki/c/dress', at: '2026-12', min: true },
      },
      {
        name: '제이스포사', area: '강남 청담',
        type: '웨딩드레스',
        desc: '같은 BEST 13곳. 자체 제작·수입 드레스를 함께 갖추고 클래식한 디자인에 화려한 비즈를 더한 드레스가 많은 샵이에요.',
        phone: '02-542-0803',
        phoneSource: 'http://www.eweddingfair.co.kr/brand/page/jsposa',
        estimate: { amount: 960000, per: 'total', how: '드레스 기본 상품 공개가부터', source: '웨딩톡 참가격 공개가 https://weddingtalk.kr/wiki/c/dress', at: '2026-12', min: true },
      },
      {
        name: '위드브라이드', area: '강남 논현',
        type: '웨딩드레스',
        desc: '같은 BEST 13곳. 디자인과 제작을 직접 하는 자체 제작 샵으로, 손으로 다는 비즈 장식과 체형에 맞춘 추천이 강점이에요.',
        phone: '02-543-7311',
        phoneSource: 'https://www.instagram.com/with_bride',
        estimate: { amount: 1000000, per: 'total', how: '드레스 기본 상품 공개가부터', source: '웨딩톡 참가격 공개가 https://weddingtalk.kr/wiki/c/dress', at: '2026-12', min: true },
      },
      {
        name: '브라이드벨라', area: '강남 청담',
        type: '웨딩드레스',
        desc: '같은 BEST 13곳. 수입드레스와 자체 디자인을 함께 선보이는 멀티샵으로 사이즈 선택 폭이 넓어요.',
        phone: '02-546-0391',
        phoneSource: 'https://blog.naver.com/jk925130',
        estimate: { amount: 630000, per: 'total', how: '드레스 기본 상품 공개가부터', source: '웨딩톡 참가격 공개가 https://weddingtalk.kr/wiki/c/dress', at: '2026-12', min: true },
      },
      {
        name: '케이트린', area: '강남 청담',
        type: '웨딩드레스',
        desc: '같은 BEST 13곳. 뉴욕 웨딩 컬렉션에서 고른 수입 드레스와 자체 제작 드레스를 함께 선보이는 편집샵이에요.',
        phone: '02-511-2504',
        phoneSource: 'http://www.katelynn.co.kr/',
        estimate: { amount: 1050000, per: 'total', how: '드레스 기본 상품 공개가부터', source: '웨딩톡 참가격 공개가 https://weddingtalk.kr/wiki/c/dress', at: '2026-12', min: true },
      },
      {
        name: '셀레네웨딩', area: '강남 청담',
        type: '웨딩드레스',
        desc: '같은 BEST 13곳. 자체 제작 드레스를 중심으로 고급 소재의 장점과 라인을 살린 드레스를 선보여요.',
        phone: '02-514-1690',
        phoneSource: 'https://selenewedding.creatorlink.net/',
        estimate: { amount: 900000, per: 'total', how: '드레스 기본 상품 공개가부터', source: '웨딩톡 참가격 공개가 https://weddingtalk.kr/wiki/c/dress', at: '2026-12', min: true },
      },
      { name: '비비드블랑', insta: 'bbdeblanc', phone: '02-3444-8902', phoneSource: 'https://www.instagram.com/bbdeblanc/', area: '강남 논현 (선릉로137길)', type: '웨딩드레스', desc: '청담 본점과 제주 직영점을 운영하는 드레스샵이에요. 위탁 없이 드레스를 자체 제작한다고 공식 홈페이지에 소개해요.', site: 'http://bbdeblanc.com/' },
      { name: '소유브라이덜', insta: 'soyoobridal_official', area: '강남 청담 (선릉로152길)', type: '웨딩드레스', desc: '엘리 사브, 오스카 드 라 렌타, 미라 즈윌링거 같은 해외 디자이너 웨딩드레스를 골라 소개하는 하이엔드 부티크예요.', site: 'https://www.soyoobridal.com/' },
    ],
  },
  {
    id: 'makeup',
    title: '메이크업',
    note: '같은 BEST 목록의 메이크업 부문(BEST 8)에, 공식 채널로 확인한 청담 헤어·메이크업 샵을 더했어요.',
    items: [
      { name: '겐그레아', desc: '강남 청담에 있는 웨딩 헤어·메이크업 샵이에요. 다이렉트결혼준비 BEST 목록에 올랐어요. 기본 상품 공개가는 59만 원부터예요.', phone: '02-511-0177', phoneSource: 'https://www.instagram.com/cenchrea_official/', area: '강남 청담 (선릉로 727)', estimate: { amount: 585000, per: 'total', how: '본식+촬영 신랑·신부 헤어메이크업 실장 등급 정가', source: '웨딩톡 아이웨딩 공개가 https://weddingtalk.kr/wiki/웨딩메이크업-가격표-전체', at: '2026-12' } }, { name: '로나', desc: '강남 청담에 있는 웨딩 헤어·메이크업 샵이에요. 다이렉트결혼준비 BEST 목록에 올랐어요. 기본 상품 공개가는 57만 원부터예요.', phone: '02-545-1707', phoneSource: 'https://blog.naver.com/lyj9699/224350356198', area: '강남 청담', estimate: { amount: 570000, per: 'total', how: '본식+촬영 신랑·신부 헤어메이크업 실장 등급 정가', source: '웨딩톡 아이웨딩 공개가 https://weddingtalk.kr/wiki/웨딩메이크업-가격표-전체', at: '2026-12' } }, { name: '메이븐', desc: '강남 청담에 있는 웨딩 헤어·메이크업 샵이에요. 다이렉트결혼준비 BEST 목록에 올랐어요. 기본 상품 공개가는 72만 원부터예요.', phone: '02-542-1122', phoneSource: 'https://www.instagram.com/mavenwedding/', area: '강남 청담', estimate: { amount: 715000, per: 'total', how: '본식+촬영 헤어메이크업 공개가부터 (71.5만~82.5만 원)', source: '웨딩톡 베리굿웨딩컴퍼니 공개가 https://weddingtalk.kr/', at: '2026-12', min: true } }, { name: '앤드뮤', desc: '웨딩 헤어·메이크업 샵이에요. 다이렉트결혼준비 BEST 목록에 올랐어요. 기본 상품 공개가는 72만 원부터예요.', estimate: { amount: 720000, per: 'total', how: '본식+촬영 헤어메이크업 공개가부터 (72만~82만 원)', source: '웨딩톡 아이웨딩 공개가 https://weddingtalk.kr/', at: '2026-12', min: true } },
      { name: '제이와이', desc: '강남 청담에 있는 웨딩 헤어·메이크업 샵이에요. 다이렉트결혼준비 BEST 목록에 올랐어요. 기본 상품 공개가는 59만 원부터예요.', phone: '0507-1383-3764', phoneSource: 'https://blog.naver.com/now_youseeme_/223437146745', area: '강남 청담 (압구정로60길)', estimate: { amount: 585000, per: 'total', how: '본식+촬영 신랑·신부 헤어메이크업 실장 등급 정가', source: '웨딩톡 아이웨딩 공개가 https://weddingtalk.kr/wiki/웨딩메이크업-가격표-전체', at: '2026-12' } }, { name: '치치라보', desc: '강남 청담에 있는 웨딩 헤어·메이크업 샵이에요. 다이렉트결혼준비 BEST 목록에 올랐어요. 기본 상품 공개가는 92만 원부터예요.', phone: '02-543-7707', phoneSource: 'https://www.instagram.com/chichilabo_official/', area: '강남 청담 (도산대로75길)', estimate: { amount: 920000, per: 'total', how: '본식+촬영 신랑·신부 헤어메이크업 단일 공개가', source: '웨딩톡 다이렉트컴즈 공개가 https://weddingtalk.kr/', at: '2026-12' } }, { name: '헤움', desc: '강남에 있는 웨딩 헤어·메이크업 샵이에요. 다이렉트결혼준비 BEST 목록에 올랐어요. 기본 상품 공개가는 58만 원부터예요.', phone: '02-511-3882', phoneSource: 'https://www.instagram.com/reel/DHFQmY_SWaE/', area: '강남 (언주로)', estimate: { amount: 580000, per: 'total', how: '본식+촬영 헤어메이크업 실장 등급 공개가부터', source: '웨딩톡 신부야 공개가 https://weddingtalk.kr/wiki/웨딩메이크업-가격표-전체', at: '2026-12', min: true } }, { name: '히엘', desc: '강남 청담에 있는 웨딩 헤어·메이크업 샵이에요. 다이렉트결혼준비 BEST 목록에 올랐어요. 기본 상품 공개가는 57만 원부터예요.', phone: '02-3446-2571', phoneSource: 'https://www.instagram.com/p/CuTCg1IvK88/', area: '강남 청담 (삼성로 766)', estimate: { amount: 565000, per: 'total', how: '본식+촬영 신랑·신부 헤어메이크업 실장 등급 정가', source: '웨딩톡 아이웨딩 공개가 https://weddingtalk.kr/wiki/웨딩메이크업-가격표-전체', at: '2026-12' } },
      { name: '애브뉴준오 청담', insta: 'avenuejuno_wedding', phone: '02-2138-0605', phoneSource: 'https://www.instagram.com/avenuejuno_wedding/', area: '강남 청담 (삼성로 728)', desc: '헤어·메이크업·네일을 함께 하는 대형 뷰티 살롱이에요. 웨딩 상담은 본점 웨딩실(내선 2번)에서 받아요.' },
      { name: '제니하우스 청담힐', insta: 'jennyhousewedding', phone: '02-512-1492', phoneSource: 'https://www.instagram.com/jennyhousewedding/', area: '강남 청담 (선릉로146길 56)', desc: '청담동 뷰티 살롱 제니하우스의 웨딩 헤어·메이크업이에요. 웨딩 상담 전화는 공식 웨딩 계정에 적힌 번호예요.' },
    ].map((p) => ({ ...p, type: '웨딩 메이크업' })),
  },
  {
    id: 'snap',
    title: '스냅 촬영',
    note: '다이렉트결혼준비 공식 BEST·추천 목록과 공개 기사에서 확인된 곳이에요. 상담 전화는 업체 공식 홈페이지에 적힌 번호만 넣었어요. 위 분류 버튼으로 본식스냅·웨딩스냅·아이폰스냅을 나눠 볼 수 있어요.',
    items: [
      {
        name: '바이모먼트', area: '서울 광진구', snapType: 'ceremony',
        type: '본식스냅',
        desc: '다이렉트결혼준비 26년 7월 본식스냅 BEST 3곳에 포함. 밝고 깔끔한 색감으로 신부대기실부터 예식 흐름을 담는 본식스냅·본식영상 업체예요.',
        phone: '010-2309-0682',
        phoneSource: 'https://xn--s22bths1b26zcwn.com/',
      },
      {
        name: '리엘로 스냅', snapType: 'ceremony',
        type: '본식스냅',
        desc: '같은 BEST 3곳. 화이트톤 색감에 원본 전체를 전달하는 본식스냅·본식 DVD 스튜디오예요.',
        phone: '010-5865-6468',
        phoneSource: 'https://rielo.co.kr/',
      },
      {
        name: '사계절스튜디오', insta: 'fourseason_snap', snapType: 'ceremony',
        type: '본식스냅',
        desc: '같은 BEST 3곳. 서울·수도권 호텔·컨벤션·채플 홀의 조명과 동선을 아는 본식스냅·원판·본식영상 전문 스튜디오예요.',
        phone: '02-543-2731',
        phoneSource: 'http://www.xn--989ar1nm3jw2bb0g58cwv0a.kr/',
      },
      {
        name: '까미유스냅', insta: 'camillesnap_official', snapType: 'ceremony',
        type: '본식스냅',
        desc: '다이렉트결혼준비 웨딩스냅 상담·견적 목록에 오른 강남 본식스냅 업체. 메인 작가 1인이 신부대기실부터 예식 끝까지 찍고 앨범 페이지 수로 상품을 나눠요.',
        phone: '02-6013-2200',
        phoneSource: 'http://weddingsnap.kr/',
      },
      {
        name: '소호스튜디오', snapType: 'ceremony',
        type: '본식스냅',
        desc: '같은 견적 목록에 오른 본식스냅 업체. 신부대기실부터 피로연 인사까지 찍고 기념 원판 앨범을 함께 만드는 상품을 내요.',
        phone: '02-514-7315',
        phoneSource: 'http://sohostudio.co.kr/',
      },
      {
        name: '언아더데이', insta: 'anotherday_official', snapType: 'ceremony',
        type: '본식스냅',
        desc: '같은 목록에 오른 서울 중구 본식스냅 업체. 본식스냅과 원판을 90p 합본 앨범으로 묶는 상품이 대표적이에요.',
        phone: '02-542-1877',
        phoneSource: 'http://an-otherday.com/',
        estimate: { amount: 800000, per: 'total', how: '본식스냅 아이웨딩 공개가 (구성 미표기)', source: '웨딩톡 아이웨딩 공개가 https://weddingtalk.kr/wiki/c/studio', at: '2026-12' },
      },
      {
        name: '라뮤즈스튜디오', snapType: 'wedding', site: 'https://www.instagram.com/lamuze_studio_/',
        type: '웨딩스냅',
        desc: '다이렉트결혼준비가 서울·근교 야외 스냅 업체 5곳으로 소개한 곳. 경기 남양주 물의정원과 능내역을 배경으로 그리너리한 야외 스냅을 찍어요.',
        estimate: { amount: 1180000, per: 'total', how: '스튜디오 촬영 기본 상품 공개가부터 (스냅 상품 아님 주의)', source: '웨딩톡 참가격 공개가 https://weddingtalk.kr/wiki/c/studio', at: '2026-12', min: true },
      },
      {
        name: '프롬딜라이트', area: '서울·인천', snapType: 'wedding', site: 'https://www.instagram.com/_from.delight_/',
        type: '웨딩스냅',
        desc: '모카(MOCA)가 서울 웨딩 스튜디오·스냅 추천 10팀으로 소개한 부부 작가 팀. 야외스냅과 본식스냅을 함께 하고 한강·바다·숲 코스를 짜 줘요.',
      },
      {
        name: '사뭇', area: '서울', snapType: 'wedding', site: 'https://www.instagram.com/_4moot',
        type: '웨딩스냅',
        desc: '모카 추천 10팀과 만삭 스냅 추천 기사에 함께 소개된 서울 기반 스냅 작가. 노을공원·한강 같은 서울 야외와 제주에서 디지털·필름을 함께 찍어요.',
      },
    ],
  },
];


// 답례품 업체: 공식 몰·공식 홈페이지나 공개 자료로 확인된 곳만 넣어요 (주소: wedding/gift/ 의 각 칸)
export const giftGroups: Group[] = [
  {
    id: 'rice-cake',
    title: '떡·한과',
    note: '답례떡, 한과 세트를 맞춤 포장해 주는 곳이에요.',
    items: [
      {
        name: '떡보의하루', insta: 'korea_dcake',
        area: '전국 매장',
        type: '답례떡',
        desc: '결혼답례떡을 비롯해 돌·백일·조문 답례떡을 다루는 답례떡 전문 브랜드예요. 답례 스티커를 1개만 주문해도 무료로 제작·부착해 주고 배송지 인근 매장에서 직접 배송하는 실온떡이라는 점을 공식 홈페이지 안내와 주문 후기에서 확인했어요.',
        site: 'https://www.dcake.co.kr',
      },
      {
        name: '행떡', insta: 'hang.dduk', phone: '010-8313-0369', phoneSource: 'https://hangdduk.com/',
        area: '경기 김포',
        type: '답례떡',
        desc: '김포의 떡집으로 공식 홈페이지에 개업·답례·조문·선물용 떡 구성이 따로 있어요. 원하는 문구와 그림으로 커스텀 스티커를 만들어 주고 답례떡 포장 종류가 수십 가지라고 안내해요.',
        site: 'https://www.hangdduk.com/gift',
        estimate: { amount: 3500, per: 'item', source: 'https://www.hangdduk.com/gift', at: '2026-12' },
      },
      {
        name: '압구정공주떡', phone: '02-516-3643', phoneSource: 'https://m.kongjudduk.co.kr/',
        area: '서울 강남 압구정',
        type: '답례떡',
        desc: '공식 홈페이지에 답례떡 카테고리(답례 2호·4호·6호·8호 등 깨인절미·영양떡·두텁떡 구성)가 있고, 기념일이나 행사에 맞춘 맞춤 제작 서비스를 제공한다고 안내해요.',
        site: 'https://m.kongjudduk.co.kr/',
        estimate: { amount: 8500, per: 'item', source: 'https://m.kongjudduk.co.kr/', at: '2026-12' },
      },
      {
        name: '경기떡집',
        area: '서울 마포 망원',
        type: '답례떡',
        desc: '서울 망원동 오래가게로 대표 메뉴는 이북식 인절미인 이티떡이에요. 공식 몰에 단체주문 메뉴가 있고, 결혼 답례로 주문할 때 답례 메시지를 적으면 라벨지를 붙여 줬다는 후기를 확인했어요.',
        phone: '02-333-8880',
        phoneSource: 'https://kricecake.com/product/2색-이티/49/',
        site: 'https://kricecake.com/category/전국택배/52/',
      },
      {
        name: '강릉은정한과', phone: '033-647-0327', phoneSource: 'https://jhankwa.com/',
        area: '강원 강릉',
        type: '한과 세트',
        desc: '강릉 한과마을의 유과 전문점으로, 우체국쇼핑 입점몰에 결혼식·웨딩용으로 표기된 은정답례2호 세트와 보자기 포장 은정답례3호 세트가 올라와 있어요. 문구 인쇄 가능 여부는 상담으로 확인해 주세요.',
        site: 'https://mall.epost.go.kr/fo/partner/partnerShop.do?suppCompId=100005882',
        estimate: { amount: 13000, per: 'item', source: 'https://mall.epost.go.kr/fo/partner/partnerShop.do?suppCompId=100005882', at: '2026-12' },
      },
    ],
  },
  {
    id: 'towel',
    title: '수건',
    note: '이름·날짜 자수나 맞춤 띠지를 넣어 주는 수건 업체예요.',
    items: [
      {
        name: '땡스샵', insta: 'thankshop.co.kr', phone: '031-701-3713', phoneSource: 'https://thankshop.co.kr/', area: '온라인 주문',
        type: '웨딩 자수 답례수건',
        desc: '공식 몰 상품 페이지에서 결혼 자수 디자인(로맨틱웨딩·해피웨딩 등)과 맞춤자수 옵션을 확인했고, 주문 시 행사주인공·행사종류(결혼)·행사날짜를 입력하게 돼 있어요. 최소 주문은 20개예요.',
        site: 'https://thankshop.co.kr',
        online: true,
      },
      {
        name: '심쿵기프트', insta: 'simkung_gift', area: '온라인 주문',
        type: '답례수건',
        desc: '공식 가이드에서 결혼식 답례품으로 이름·감사 인사를 자수로 넣는 구성을 확인했어요. 송월 컬러풀40 170g 기준 최소 100개예요.',
        phone: '1544-6233',
        phoneSource: 'https://simkunggift.co.kr/%eb%af%b8%ec%9a%a9%ec%8b%a4-%ec%88%98%ea%b1%b4-%ec%a0%9c%ec%9e%91-%ec%9d%b8%ec%87%84-%ec%97%85%ec%86%8c%ec%9a%a9-%ec%88%98%ea%b1%b4-%ec%a0%9c%ec%9e%91-%ec%9d%b8%ec%87%84-%ec%82%ac%ec%9a%b0%eb%82%98/',
        site: 'https://kongdacgift.com',
        online: true,
        estimate: { amount: 5340, per: 'item', source: 'https://simkunggift.co.kr/songwol-colorful-towel-return-gift-branding/', at: '2026-12' },
      },
      {
        name: '판촉물본사', area: '온라인 주문',
        type: '답례수건',
        desc: '공식 몰 상품 페이지에서 송월타올 수건에 실크인쇄·자수인쇄로 문구를 넣을 수 있고 최소 30개부터 주문 가능한 것을 확인했어요. 인쇄비용은 제품에 따라 별도일 수 있어요.',
        phone: '1833-9433',
        phoneSource: 'https://xn--392bu5aj7ewzqokh.kr/product/%EC%86%A1%EC%9B%94%ED%83%80%EC%98%AC-%EC%84%A4%EC%9E%90%EC%88%98-1%EB%A7%A4-%EC%84%A0%EB%AC%BC%EC%84%B8%ED%8A%B8%EC%BC%80%EC%9D%B4%EC%8A%A4-%ED%98%B8%ED%85%94%ED%83%80%EC%98%AC-10109078276977',
        site: 'https://xn--392bu5aj7ewzqokh.kr',
        online: true,
        estimate: { amount: 3726, per: 'item', source: 'https://xn--392bu5aj7ewzqokh.kr/product/%EC%86%A1%EC%9B%94%ED%83%80%EC%98%AC-%EC%84%A4%EC%9E%90%EC%88%98-1%EB%A7%A4-%EC%84%A0%EB%AC%BC%EC%84%B8%ED%8A%B8%EC%BC%80%EC%9D%B4%EC%8A%A4-%ED%98%B8%ED%85%94%ED%83%80%EC%98%AC-10109078276977', at: '2026-12' },
      },
      {
        name: '양심판촉 더망고기프트', insta: 'themangopanchok',
        area: '경기 부천',
        type: '웨딩 자수 답례수건',
        desc: '공식 페이지에서 결혼 답례품으로 신랑·신부 이름과 기념일을 자수하는 구성을 명시한 것을 확인했어요. 컴퓨터자수·패치자수 방식과 무료 시안을 안내해요.',
        phone: '032-677-0818',
        phoneSource: 'https://xn--cw4bj2c62jlug.kr/',
        site: 'https://koreagift.net',
      },
    ],
  },
  {
    id: 'coffee-tea',
    title: '커피·차',
    note: '드립백 커피, 티백 세트를 답례용으로 포장해 주는 곳이에요.',
    items: [
      {
        name: '바른손카드 답례품', insta: 'barunsoncard', area: '온라인 주문',
        type: '티백 세트',
        desc: '공식 답례품 페이지에서 오설록 블루밍 데이(티백 3종 각 3입, 총 9입)를 결혼 답례품으로 팔고, 스티커 디자인 선택과 희망 출고일 지정을 받는 것을 확인했어요. 이름·날짜 맞춤 문구 인쇄가 아니라 정해진 스티커 디자인 선택 방식이에요.',
        phone: '1644-0708',
        phoneSource: 'https://www.barunsoncard.com/Product/OptionDetail/41145',
        site: 'https://www.barunsoncard.com/Product/OptionDetail/41145',
        online: true,
        estimate: { amount: 6399, per: 'item', source: 'https://www.barunsoncard.com/Product/OptionDetail/41145', at: '2026-12' },
      },
      {
        name: '엘리펀트 커피랩', insta: 'eleepahntcoffeelab', area: '온라인 주문 (아이디어스)',
        type: '드립백 커피',
        desc: '아이디어스 판매 페이지에서 결혼식·돌잔치 등 답례용 3구 드립백 세트(12g 드립백 3개입+펄프 박스+데코 스티커)를 팔고, 라벨 종류와 스티커를 옵션으로 고를 수 있으며 대량 주문·예약 출고가 가능하다고 안내한 것을 확인했어요.',
        site: 'https://www.idus.com/v2/product/36cced75-0e4b-42cc-b7e8-2295205a083f',
        online: true,
        estimate: { amount: 8900, per: 'item', source: 'https://www.idus.com/v2/product/36cced75-0e4b-42cc-b7e8-2295205a083f', at: '2026-12' },
      },
      {
        name: '셰프펌킨', insta: 'chefpumpkin', area: '온라인 주문',
        type: '드립백 커피 포함 답례 세트',
        desc: '공식 몰 혼합 답례품 선물세트 페이지에서 잼·스콘·드립백커피 세트 구성과 드립백커피 추가 옵션을 팔고, 스티커 고르기와 로고·사진을 보내는 옵션을 받는 것을 확인했어요. 구움과자가 중심이라 커피만 원하는 경우엔 구성을 확인해야 해요.',
        phone: '010-2399-2691',
        phoneSource: 'https://chefpumpkin.co.kr/product/혼합-답례품-선물세트/60/',
        site: 'https://chefpumpkin.co.kr/product/혼합-답례품-선물세트/60/',
        online: true,
      },
    ],
  },
  {
    id: 'honey-health',
    title: '꿀·건강식품',
    note: '꿀스틱, 견과, 홍삼 등 건강식품 답례품이에요.',
    items: [
      {
        name: '블루프롬더플래닛', area: '온라인 주문',
        type: '홍삼스틱·견과·호두정과',
        desc: '공식 사이트 상품 페이지에서 확인했어요. 6년근 국산 홍삼스틱 10포, 견과류·호두정과 답례품을 1개부터 주문할 수 있고, 이름·감사 문구·사진을 넣은 맞춤 라벨(카드)을 추가금액 없이 제작해 줘요.',
        phone: '010-5664-2263',
        phoneSource: 'https://www.bluefromtheplanet.co.kr/products/red-ginseng',
        site: 'https://www.bluefromtheplanet.co.kr/products',
        online: true,
        estimate: { amount: 4300, per: 'item', source: 'https://www.bluefromtheplanet.co.kr/products/red-ginseng', at: '2026-12' },
      },
      {
        name: '심쿵기프트', insta: 'simkung_gift', area: '온라인 주문',
        type: '꿀 선물세트·호두정과',
        desc: '공식 가이드 페이지에서 확인했어요. 꿀+허니스푼 선물세트는 스티커 제작이 무료이고, 호두정과는 개별포장 5개입에 원하는 문구를 30자 이내로 넣을 수 있어요.',
        phone: '1544-6233',
        phoneSource: 'https://simkunggift.co.kr/%ed%8c%94%ec%88%9c-%eb%8b%b5%eb%a1%80%ed%92%88-%ec%b6%94%ec%b2%9c-%ec%84%bc%ec%8a%a4%ec%9e%88%eb%8a%94-%ed%8c%94%ec%88%9c%ec%9e%94%ec%b9%98-%eb%8b%b5%eb%a1%80%ed%92%88-%ea%b8%b0%eb%85%90%ed%92%88/',
        site: 'https://kongdacgift.com',
        online: true,
      },
      {
        name: '기프투데이', insta: 'giftoday123', area: '온라인 주문',
        type: '꿀스틱·벌꿀 선물세트',
        desc: '기프투데이 B2B 공식 페이지에서 확인했어요. 벌꿀·꿀스틱 답례품 6종을 수량별 단가로 비교할 수 있고 최소 주문은 상품별 8~70개예요. 문구 인쇄 가능 여부는 견적 상담에서 확인이 필요해요.',
        phone: '070-8057-6565',
        phoneSource: 'http://b2b.giftoday.co.kr/p/돌답례품수건벌꿀',
        site: 'https://www.giftoday.co.kr/',
        online: true,
      },
      {
        name: '커머스원', insta: 'commerceone.io', area: '온라인 주문',
        type: '홍삼스틱·견과 선물세트',
        desc: '공식 몰 상품 페이지에서 확인했어요. 홍삼스틱 18ml 26포 손잡이케이스 세트와 견과 선물세트 등을 팔고, 원고·도안을 보내면 시안을 만들어 확인 후 인쇄하는 방식이에요.',
        phone: '1833-9433',
        phoneSource: 'http://m.commerceone.io/product/%EA%B3%A0%EB%A0%A4-%EB%B0%B1%EB%85%84-%EB%B0%9C%ED%9A%A8-%ED%99%8D%EC%82%BC-%EC%8A%A4%ED%8B%B1-18ml-26%ED%8F%AC-154656',
        site: 'http://m.commerceone.io/product/%EA%B3%A0%EB%A0%A4-%EB%B0%B1%EB%85%84-%EB%B0%9C%ED%9A%A8-%ED%99%8D%EC%82%BC-%EC%8A%A4%ED%8B%B1-18ml-26%ED%8F%AC-154656',
        online: true,
      },
      {
        name: '땡스샵', insta: 'thankshop.co.kr', phone: '031-701-3713', phoneSource: 'https://thankshop.co.kr/', area: '온라인 주문',
        type: '꿀스틱 세트',
        desc: '공식 몰 상품 페이지에서 확인했어요. 국내산 사양벌꿀 꿀스틱에 세면타올·머그를 묶은 세트를 손잡이 케이스에 포장해 보내고, 결혼 행사용 자수 디자인과 맞춤자수 옵션이 있어요. 최소 주문수량은 20개예요.',
        site: 'https://thankshop.co.kr/product/세면타올-꿀스틱-모래머그-1p/2588/',
        online: true,
      },
    ],
  },
  {
    id: 'living',
    title: '생활용품',
    note: '핸드워시, 디퓨저, 캔들 같은 생활용품 답례품이에요.',
    items: [
      {
        name: '바른손카드 답례품', insta: 'barunsoncard', area: '온라인 주문',
        type: '핸드워시',
        desc: '공식몰 상품페이지에서 결혼 답례품으로 판매 중인 생활공작소 핸드워시 기프트를 확인했어요. 스티커는 정해진 디자인 중 선택하는 방식이고, 희망 출고일을 지정할 수 있어요.',
        phone: '1644-0708',
        phoneSource: 'https://www.barunsoncard.com/Product/OptionDetail/41146',
        site: 'https://www.barunsoncard.com/Product/OptionDetail/41146',
        online: true,
        estimate: { amount: 3699, per: 'item', source: 'https://www.barunsoncard.com/Product/OptionDetail/41146', at: '2026-12' },
      },
      {
        name: '심쿵기프트', insta: 'simkung_gift', area: '온라인 주문',
        type: '디퓨저·핸드워시',
        desc: '공식 가이드에서 웨딩·돌잔치 답례품으로 디퓨저와 핸드워시를 안내하는 것을 확인했어요. 옵타움 디퓨저는 15개부터 제작 가능하고 라벨지 컬러인쇄와 선물포장이 무료라고 적혀 있어요.',
        phone: '1544-6233',
        phoneSource: 'https://simkunggift.co.kr/%ec%84%a0%eb%ac%bc%ec%9a%a9-%eb%94%94%ed%93%a8%ec%a0%80-%ec%a0%9c%ec%9e%91-%eb%94%94%ed%93%a8%ec%a0%80-%eb%8b%b5%eb%a1%80%ed%92%88-%ec%a0%9c%ec%9e%91-%ec%b0%a8%eb%9f%89%ec%9a%a9-%eb%94%94%ed%93%a8/',
        site: 'https://kongdacgift.com',
        online: true,
      },
      {
        name: '수향', phone: '02-516-5618', phoneSource: 'https://en.soohyang.co.kr/', area: '온라인 주문',
        type: '캔들·디퓨저',
        desc: '공식몰 상품페이지에서 캔들과 디퓨저 라벨에 원하는 문구를 20자 이내로 인쇄하는 라벨링 서비스를 확인했어요. 신랑신부 이름이나 결혼 날짜를 넣는 웨딩 답례용으로 쓸 수 있는 맞춤 방식이에요.',
        site: 'https://en.soohyang.co.kr/product/soohyang-candle-200g-champagne-rose/89/',
      },
    ],
  },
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
        name: '아르니스', insta: 'arnysofficial',
        area: '강남 논현',
        type: '비스포크 맞춤',
        desc: '비스포크 맞춤 예복과 턱시도 대여를 함께 하는 테일러샵이에요. 상담에서 원단과 디자인을 고르고 가봉으로 핏을 잡아요. 맞춤 고객에게 촬영·본식용 대여복과 소품을 함께 맞춰 줘요.',
        phone: '02-542-3721',
        phoneSource: 'http://arnys.kr/contact',
        site: 'http://arnys.kr/',
      },
      {
        name: '레리치', insta: 'lerici_official',
        area: '용산 남산',
        type: '비스포크 맞춤',
        desc: '나폴리탄 수트의 원형인 스콜라 누오바 기법으로 짓는 맞춤 하우스예요. 공방 장인이 재단·봉제·마감을 직접 하고, 한 달에 만드는 수량이 적어 상담 일정을 미리 잡아야 해요.',
        phone: '02-549-5356',
        phoneSource: 'https://lerici.co/pages/about',
        site: 'https://lerici.co/',
        estimate: { amount: 5200000, per: 'total', how: '맞춤, 예산 520만 원 이상 구간 시작가', source: '네이버 블로그 후기 https://weddingreview.tistory.com/', at: '2026-12', min: true },
      },
      {
        name: '헤리츠 테일러', insta: 'heritztailor_',
        area: '강남 청담',
        type: '맞춤·대여',
        desc: '압구정로72길 건물 2층 맞춤센터와 지하 1층 렌탈센터로 공간이 나뉘어 있어요. 맞춤은 원단 선택부터 가봉까지, 대여는 준비된 수트를 직접 입어 보고 비교해요.',
        phone: '02-511-9876',
        phoneSource: 'https://heritztailor.com/',
        site: 'https://heritztailor.com/',
        estimate: { amount: 1000000, per: 'total', how: '맞춤, 가격대 100만~180만 원대 시작가', source: '블로그 후기 https://weddingjunge.tistory.com/', at: '2026-12', min: true },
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
        name: '제냐 (에르메네질도 제냐)', insta: 'zegna',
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
        name: '보헨 수트 & 턱시도 청담', insta: 'bohen_official',
        area: '강남 청담',
        type: '맞춤·대여',
        desc: '삼성로133길 노블레스타워 지하 2층의 비스포크 수트·턱시도 하우스예요. 맞춤과 렌탈을 함께 운영해요.',
        phone: '02-515-3675',
        phoneSource: 'https://www.bohen.co.kr/',
        site: 'https://www.bohen.co.kr/',
        estimate: { amount: 400000, per: 'total', how: '대여, 턱시도 대여 1벌 패키지 정가', source: '바른손카드 정가 https://www.barunsoncard.com/Product/OptionDetail/43066', at: '2026-12' },
      },
      {
        name: '더플랜청담', insta: 'theplanbycheongdam_official',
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
        estimate: { amount: 1190000, per: 'total', how: '맞춤 예복 패키지 119만 원부터', source: '견적 정리 후기 https://app.notion.com/p/ATLE-361f9857140480b2bb06fa69cd754ff1', at: '2026-12', min: true },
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
        name: '아티플로 종로본점', insta: 'artiflo_official',
        area: '종로3가',
        type: '맞춤·대여',
        desc: '종로3가역 15번 출구 근처 종로 122 3~4층 매장이에요. 맞춤예복·혼주정장과 턱시도 대여를 함께 해요.',
        phone: '02-2285-2862',
        phoneSource: 'https://maps.google.com/?cid=4995625430056068835',
        site: 'http://artiflo.kr/',
        estimate: { amount: 407000, per: 'total', how: '대여, 촬영 렌탈 패키지 정가', source: '바른손카드 정가 https://www.barunsoncard.com/Product/OptionDetail/53005', at: '2026-12' },
      },
      {
        name: '아르마리오 종로점', insta: 'armario.seoul',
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
        estimate: { amount: 600000, per: 'total', how: '맞춤 웨딩 패키지 60만 원대부터 정찰제', source: '블로그 후기 http://suyeonii.tistory.com', at: '2026-12', min: true },
      },
      {
        name: '루쏘소 종로직영점', insta: 'lussoso_official',
        area: '종로 연건동',
        type: '맞춤·대여',
        desc: '율곡로 197 1층의 직영점이에요. 맞춤예복과 대여복을 함께 준비하고 대여복 픽업·반납 일정을 안내해요.',
        phone: '02-741-4270',
        phoneSource: 'https://maps.google.com/?cid=5284659513361132558',
        site: 'https://www.lussoso.com/',
        estimate: { amount: 870000, per: 'total', how: '맞춤 웨딩 풀패키지B 까노니코 원단 (2023년 계약 후기)', source: '블로그 후기 https://starryhee.tistory.com/44', at: '2026-12' },
      },
      {
        name: '포튼가먼트 종로점', insta: 'fotton_jongro',
        area: '종로3가',
        type: '맞춤·대여',
        desc: '전국 지점을 둔 맞춤정장 브랜드의 종로점이에요. 자체 작업실에서 제작하고 지점 어디서든 A/S를 받을 수 있다고 안내해요.',
        phone: '02-765-8514',
        phoneSource: 'https://maps.google.com/?cid=15988385645026976614',
        site: 'http://fottongarment.co.kr/',
        estimate: { amount: 1000000, per: 'total', how: '맞춤 국내 원단 최소 100만 원 (강남점 상담 후기, 체인 정찰제)', source: '블로그 후기 https://kkangchongss-life.tistory.com/', at: '2026-12', min: true },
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
      { name: '까르띠에', insta: 'cartier', phone: '1877-4326', phoneSource: 'https://www.cartier.com/ko-kr/contact-customer-care', area: '주요 백화점·청담 부티크', type: '명품 주얼리', desc: '러브, 트리니티 같은 대표 라인을 웨딩링으로 많이 찾아요', online: true, site: 'https://www.cartier.com', estimate: { amount: 2880000, per: 'total', how: '1895 웨딩 밴드 옐로우 골드 2.5mm 1개 144만 원 × 2개', source: '까르띠에 공식 사이트', at: '2026', min: true } },
      { name: '티파니앤코', insta: 'tiffanyandco', phone: '1670-1837', phoneSource: 'https://www.tiffany.kr/contact-us.html', area: '주요 백화점·청담 부티크', type: '명품 주얼리', desc: '밀그레인·티파니 트루 등 웨딩 밴드 컬렉션이 있어요', online: true, site: 'https://www.tiffany.com', estimate: { amount: 3700000, per: 'total', how: '투게더 밀그레인 웨딩 밴드 플래티넘 1개 185만 원 × 2개 (매장 견적 후기, 공식 원화가 미확인)', source: '블로그 후기 https://disenadora.tistory.com/217', at: '2026', min: true } },
      { name: '불가리', insta: 'bulgari', phone: '02-6105-2120', phoneSource: 'https://www.bulgari.com/ko-kr/', area: '주요 백화점·청담 부티크', type: '명품 주얼리', desc: '비제로원 라인을 커플링·웨딩링으로 많이 골라요', online: true, site: 'https://www.bulgari.com', estimate: { amount: 7820000, per: 'total', how: '비제로원 링 로즈 골드 1개 391만 원 × 2개', source: '불가리 공식 사이트', at: '2026', min: true } },
      { name: '쇼메', insta: 'chaumetofficial', area: '주요 백화점 부티크', type: '명품 주얼리', desc: '조세핀 등 브라이덜 컬렉션을 운영해요', online: true, site: 'https://www.chaumet.com', estimate: { amount: 3480000, per: 'total', how: '비 드 쇼메 골드 1개 174만 원 × 2개 (가격 정리 글, 공식가 미확인)', source: '가격 정리 글 https://nivewon.tistory.com/entry/5-111', at: '2026', min: true } },
      { name: '부쉐론', insta: 'boucheron', phone: '080-822-0250', phoneSource: 'https://www.boucheron.com/ko', area: '주요 백화점 부티크', type: '명품 주얼리', desc: '콰트로 라인을 웨딩링으로 많이 찾아요', online: true, site: 'https://www.boucheron.com', estimate: { amount: 6500000, per: 'total', how: '콰트로 클래식 웨딩 밴드 1개 325만 원 × 2개', source: '구구스 신품가 https://www.gugus.co.kr/goods/viewGoods?goodsNo=10660085', at: '2026', min: true } },
      { name: '반클리프 아펠', insta: 'vancleefarpels', phone: '02-3442-6690', phoneSource: 'https://sg.trip.com/travel-guide/shops/seoul/van-cleef-and-arpels-seoul-maison-149389201/', area: '주요 백화점·청담 부티크', type: '명품 주얼리', desc: '웨딩 밴드와 브라이덜 링 컬렉션이 있어요', online: true, site: 'https://www.vancleefarpels.com', estimate: { amount: 5530000, per: 'total', how: '뚜쥬르 시그니처 에또왈 웨딩 밴드 2개 합계 (2024년 후기, 공식가 미확인)', source: '블로그 후기 https://thelovediary.tistory.com/28', at: '2026', min: true } },
    ],
  },
  {
    id: 'cheongdam',
    title: '청담 주얼리',
    note: '청담·압구정의 웨딩 주얼리 브랜드·공방이에요. 디자인 맞춤이 많고, 상담 전화는 공식 홈페이지나 지도 등록정보에 적힌 번호만 넣었어요.',
    items: [
      {
        name: '민준주얼리 청담본점', insta: 'minjunjewelry_official',
        area: '강남 청담',
        type: '웨딩밴드 커스터마이징',
        desc: '청담동 12-15 1·2층 매장이에요. 웨딩밴드의 컬러·질감·폭·스톤 세팅·각인을 골라 주문 제작하고, 다이아몬드 감정서와 평생 보증 서비스를 안내해요.',
        phone: '02-6081-3333',
        phoneSource: 'https://www.minjunjewelry.com/',
        site: 'https://www.minjunjewelry.com/',
      },
      {
        name: '다니엘K 주얼리', insta: 'danielkjewelry',
        area: '강남 청담',
        type: '브라이덜 주얼리',
        desc: '청담동 7-3 2층의 핸드메이드 브라이덜 주얼리 브랜드예요. 웨딩밴드와 프로포즈링을 디자인해 직접 제작하고, 월요일은 휴무예요.',
        phone: '02-517-7577',
        phoneSource: 'https://www.daniellk.com/',
        site: 'https://www.daniellk.com/',
      },
      {
        name: '오르시아', insta: 'orsia_jewelry',
        area: '강남 삼성동',
        type: '웨딩밴드·예물',
        desc: '청담하우스 단일 매장에서 쇼룸·디자인 연구소·오픈 공방을 함께 운영해요. 1974년 종로의 반지 공방에서 시작한 브랜드로, 웨딩밴드 전 제품을 고객에 맞춰 제작해요.',
        phone: '02-542-6344',
        phoneSource: 'https://www.orsia.co.kr/',
        site: 'https://www.orsia.co.kr/',
        estimate: { amount: 1500000, per: 'total', how: '웨딩밴드 커플 150만~250만 원 선 시작가 (1개 75만 원 × 2개)', source: '블로그 후기 https://honggggg.tistory.com/', at: '2026-12', min: true },
      },
      {
        name: '쥬드주얼리 청담본점', insta: 'jewdejewelry',
        area: '강남 청담',
        type: '예물·웨딩링',
        desc: '1989년부터 청담에서 예물을 해 온 브랜드예요. 자체 공방에서 핸드메이드로 웨딩링을 제작하고 1:1 상담으로 디자인을 골라요.',
        phone: '02-541-0955',
        phoneSource: 'https://maps.google.com/?cid=13810995586180684400',
        site: 'http://www.jewde.com/',
      },
      {
        name: '아크레도 청담 플래그십스토어', insta: 'acredo_korea',
        area: '강남 청담',
        type: '커스터마이징 웨딩밴드',
        desc: '2026년 8월 청담 명품거리에 문을 연 독일 커스터마이징 주얼리 브랜드의 6층 단독 매장이에요. 디자인·컬러·다이아몬드·각인을 직접 골라 주문해요.',
        phone: '02-517-6211',
        phoneSource: 'https://www.acredokorea.com/stores/cheongdam/',
        site: 'https://www.acredokorea.com/stores/cheongdam/',
        estimate: { amount: 2000000, per: 'total', how: '커스터마이징 웨딩밴드 커플 약 200만~400만 원대 시작가 (1개 100만 원 × 2개)', source: '블로그 후기 https://presenttraveler.tistory.com/27', at: '2026-12', min: true },
      },
      { name: '릴리다이아몬드 청담점', insta: 'lilydiamond_cheungdam', phone: '02-6949-5770', phoneSource: 'https://www.instagram.com/lilydiamond_cheungdam/', area: '강남 청담 (압구정로데오역 근처)', type: '웨딩밴드·디자이너 주얼리', desc: '다이아몬드 유통에서 시작한 디자이너 주얼리 브랜드예요. 청담점은 예약 상담으로 운영해요.' },
      { name: '반조애', insta: 'vanzoe_official', area: '강남 청담', type: '웨딩밴드·디자이너 주얼리', desc: '1979년부터 이어온 웨딩밴드 디자인하우스로, 반지 측면에 두 사람의 이야기를 새기는 각인으로 알려져 있어요.' },
      { name: '뮈샤 청담', phone: '1588-9391', phoneSource: 'https://www.instagram.com/reel/CI66WvMHFH0/', area: '강남 청담 (도산대로85길)', type: '웨딩밴드·디자이너 주얼리', desc: '청담동의 디자이너 주얼리 브랜드예요. 100% 예약제로 상담하고 주문 제작 반지를 만들어요.' },
    ],
  },
  {
    id: 'jongno',
    title: '종로 귀금속',
    note: '종로 귀금속 거리의 웨딩링 매장이에요. 같은 디자인도 금 시세에 따라 가격이 바뀌고, 상담 전화는 공식 홈페이지나 지도 등록정보에 적힌 번호만 넣었어요.',
    items: [
      {
        name: '일리아스 주얼리', insta: 'iliasjewelry.official',
        area: '종로5가 효성주얼리시티',
        type: '웨딩밴드·예물',
        desc: '효성주얼리시티 지하 2층 매장이에요. 웨딩밴드와 프로포즈링을 1:1 상담으로 고르고, 매장 방문은 예약제로 운영해요.',
        phone: '02-3448-8080',
        phoneSource: 'https://ilias.co.kr/',
        site: 'https://ilias.co.kr/',
        estimate: { amount: 2500000, per: 'total', how: '커플 2개 후기 평균가 약 250만 원 (1개 125만 원 × 2개)', source: '후기 정리표 https://app.notion.com/p/25-2026-11-4238cff2354f817997b2d4e9ce07b657', at: '2026-12' },
      },
      {
        name: '원골드',
        area: '종로3가',
        type: '커플링 정찰제',
        desc: '홈페이지에 제품별 금 중량과 가격을 공개하는 정찰제 매장이에요. 14K·18K 커플링을 예약 방문으로 상담하고, 수요일은 휴무예요.',
        phone: '02-763-1074',
        phoneSource: 'https://maps.google.com/?cid=869309042865068679',
        site: 'https://www.onegold.co.kr/',
        estimate: { amount: 1300000, per: 'total', how: '커플 2개 후기 평균가 약 130만 원 (1개 65만 원 × 2개)', source: '후기 정리표 https://app.notion.com/p/25-2026-11-4238cff2354f817997b2d4e9ce07b657', at: '2026-12' },
      },
      {
        name: 'G1다이아몬드', insta: 'g1diamond',
        area: '종로3가·효성주얼리시티',
        type: '다이아몬드·예물',
        desc: '종로3가 단독매장과 효성주얼리시티점 두 곳을 운영해요. 자체 디자인 공장에서 주문제작하고 평생 A/S를 안내해요.',
        phone: '02-744-6476',
        phoneSource: 'http://g1diamond.co.kr/',
        site: 'http://g1diamond.co.kr/',
        estimate: { amount: 2400000, per: 'total', how: '커플 2개 후기 평균가 약 240만 원 (1개 120만 원 × 2개)', source: '후기 정리표 https://app.notion.com/p/25-2026-11-4238cff2354f817997b2d4e9ce07b657', at: '2026-12' },
      },
      {
        name: '존폴쥬얼리', insta: 'johnpauljewelry',
        area: '종로3가 쥬얼리타운',
        type: '다이아몬드·웨딩밴드',
        desc: '3대째 이어온 종로 다이아몬드 전문 브랜드예요. 다이아몬드를 직접 수입해 웨딩밴드·프로포즈링을 제작하고, 종로점과 청담점을 함께 운영해요.',
        phone: '1661-5683',
        phoneSource: 'https://maps.google.com/?cid=408958327662190919',
        site: 'http://www.johnpaul.co.kr/',
        estimate: { amount: 1900000, per: 'total', how: '커플 2개 후기 평균가 약 190만 원 (1개 95만 원 × 2개)', source: '후기 정리표 https://app.notion.com/p/25-2026-11-4238cff2354f817997b2d4e9ce07b657', at: '2026-12' },
      },
      {
        name: '밀알쥬얼리',
        area: '종로3가 우수귀금속상가',
        type: '웨딩링·예물',
        desc: '종로우수귀금속상가 2층의 결혼예물 전문점이에요. 자체 공방에서 주문 반지를 제작하고 방문 상담을 예약으로 받아요.',
        phone: '02-2278-1677',
        phoneSource: 'http://www.gem2u.com/',
        site: 'http://www.gem2u.com/',
        estimate: { amount: 1700000, per: 'total', how: '커플 2개 후기 평균가 약 170만 원 (1개 85만 원 × 2개)', source: '후기 정리표 https://app.notion.com/p/25-2026-11-4238cff2354f817997b2d4e9ce07b657', at: '2026-12' },
      },
      { name: '동화주얼리', phone: '02-741-0103', phoneSource: 'https://www.facebook.com/donghwajewelry/photos/%EB%8F%99%ED%99%94%EC%A3%BC%EC%96%BC%EB%A6%AC_%EC%A2%85%EB%A1%9C%EC%98%88%EB%AC%BC%EA%B2%B0%ED%98%BC%EB%B0%98%EC%A7%80%EB%8B%A4%EC%9D%B4%EC%95%84%EB%AA%AC%EB%93%9C%EB%B0%98%EC%A7%80-%ED%99%88%ED%8E%98%EC%9D%B4%EC%A7%80-cafenavercomdhjewelry-%EC%9D%B8%EC%8A%A4%ED%83%80-instagramcomdonghwa_jewelry/1515101478557984/', area: '종로3가 (돈화문로 32, 2층)', type: '웨딩링·예물', desc: '1979년부터 운영한 종로3가의 예물 전문점이에요. 1:1 맞춤 제작 웨딩밴드를 상담해요.' },
      { name: '로제쥬얼리', phone: '02-2266-1034', phoneSource: 'http://jrosee.cafe24.com/web/?page=location', area: '종로3가 탑귀금속 9호', type: '웨딩링·예물', desc: '종로3가역 1번 출구 앞 탑귀금속 안의 예물 전문점이에요. 매월 마지막 주 화요일은 쉬어요.', site: 'http://jrosee.cafe24.com/' },
      { name: '트윈클링', phone: '1899-3278', phoneSource: 'https://www.twinkring.com/', area: '종로3가 (돈화문로 33-1)', type: '커플링·웨딩링', desc: '14K·18K 커플링과 웨딩밴드, 랩다이아 반지를 직영 매장에서 맞추는 종로 브랜드예요.', site: 'https://www.twinkring.com/' },
      { name: '타니아주얼리', insta: 'tania_jewelry.diamond', area: '종로 효성주얼리시티 지하1층', type: '웨딩링·예물', desc: '종로 효성주얼리시티 안의 웨딩 주얼리 브랜드예요. 심플한 디자인의 웨딩밴드를 주로 소개해요.' },
    ],
  },
];

export const hanbokGroups: Group[] = [
  {
    id: 'hanbok',
    title: '혼주한복 대여·맞춤',
    items: [
      { name: '베틀한복', insta: 'bettlehanbok', phone: '02-548-7311', phoneSource: 'https://www.instagram.com/reel/CnaeHLVKq7W/', area: '강남·영등포·분당판교·수원·인천 등 지점', type: '대여·맞춤', desc: '지점이 여러 곳(강남, 영등포, 분당 판교, 수원, 안양평촌 등)이라 지점 간 대여·반납이 가능하다는 후기가 있음' },
      { name: '테힐라한복', insta: 'teahilla_hanbok', phone: '1577-8423', phoneSource: 'https://teahillashop.com/hanbok-rental', area: '강남·송파 등 전국 직영점', type: '대여·맞춤', desc: '전국 16개 지점, 자체 제작 본견 원단으로 혼주·신부 한복을 맞춤·대여', estimate: { amount: 700000, per: 'total', how: '혼주한복 대여 1인 35만 원부터 × 어머님 2분 (공식 범위 1인 35~55만 원)', source: '테힐라한복 공식 홈페이지 https://teahillashop.com/hanbok-rental', at: '2026-12', min: true } },
      { name: '새미한복', insta: 'smhanbok', phone: '010-8506-0595', phoneSource: 'https://m.blog.naver.com/pinkberry_16/222805475076', area: '대구 본점, 서울 송파 직영점', type: '맞춤', desc: '20년 넘게 운영, 천연염색과 손누비 전문' },
      { name: '한복창', insta: 'hanbok_chang', phone: '02-766-2002', phoneSource: 'https://www.instagram.com/hanbok_chang/reels/', area: '종로 효성주얼리시티 지하1층', type: '대여·맞춤', desc: '종로 효성주얼리시티의 한복 맞춤·대여점이에요. 신랑·신부 한복과 혼주 한복을 함께 상담해요.' },
      { name: '실크루트', insta: 'silkroot_', phone: '02-2273-9285', phoneSource: 'https://silkroot.co.kr/', area: '종로 효성주얼리시티 2층', type: '대여·맞춤', desc: '경남 진주의 실크 원단 공장을 직접 운영한다고 소개하는 종로 한복점이에요. 혼주 한복 대여가 많아요.', site: 'https://silkroot.co.kr/' },
      { name: '조경선우리옷', insta: 'acijudan', phone: '010-5470-5706', phoneSource: 'https://www.instagram.com/p/DcHwehIPWJt/', area: '종로 효성주얼리시티 2층', type: '대여·맞춤', desc: '30년 넘게 운영한 종로 한복점으로, 진주 비단으로 지은 혼주·신랑신부 한복을 맞춤·대여해요.' },
      { name: '전통한복연', phone: '02-747-9370', phoneSource: 'https://m.blog.naver.com/hanbok-yeon/221329164527', area: '종로 효성주얼리시티 지하1층', type: '대여·맞춤', desc: '3대째 운영하는 종로의 한복 매장이에요. 혼주 한복 대여와 결혼 한복을 함께 다뤄요.' },
      { name: '휘한복', phone: '02-3448-2600', phoneSource: 'https://www.hwihanbok.com/', area: '강남 학동 (학동로25길)', type: '대여·맞춤', desc: '학동역 근처의 한복 대여·맞춤점이에요. 혼주 한복을 예약 상담으로 준비해요.', site: 'https://www.hwihanbok.com/' },
      { name: '반가의우리옷', insta: 'bangaui_official', phone: '010-8530-1688', phoneSource: 'https://www.instagram.com/p/Dauhrg_xMUy/', area: '강남 청담 (삼성로 716, 4층)', type: '대여·맞춤', desc: '청담역 근처의 한복점이에요. 혼주 한복과 신랑·신부 한복을 맞춤하거나 대여할 수 있어요.' },
      { name: '숙현한복', phone: '02-549-5761', phoneSource: 'https://www.facebook.com/sukhyunhanbok/', area: '서울 강남·수원·천안·청주 등 지점', type: '대여·맞춤', desc: '혼주·신랑신부 한복을 맞춤과 대여로 준비하는 한복 브랜드예요. 여러 지역에 지점이 있어요.' },
    ],
  },
];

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

// 예복·웨딩링 예상 비용 (공개 자료에서 확인된 금액만. 업체·원단·금 시세에 따라 달라요)
export const suitCost = {
  source: '각 업체 공식 홈페이지·공개 견적·후기 정리 (2026년 12월)',
  rows: [
    { label: '예복 맞춤 (1벌)', value: '약 40만 원부터', sub: '업체 공개 견적 40만~520만 원대 · 원단·브랜드에 따라 차이' },
    { label: '예복 대여 (1벌)', value: '약 8만 원부터', sub: '업체 공개 정가 40만 원대(패키지) · 기간·구성에 따라 차이' },
  ],
  example: '맞춤은 원단·브랜드·가봉 횟수에 따라, 대여는 기간과 포함 구성(셔츠·구두·액세서리)에 따라 금액이 달라져요. 정확한 금액은 업체 상담으로 확인하세요.',
};

export const ringCost = {
  source: '업체 공식 사이트·온라인 쇼핑몰 표시가 (2026년 12월 확인)',
  rows: [
    { label: '종로 귀금속 (커플 2개)', value: '약 100만 원부터', sub: '14K 1돈 반지 약 50만 원 × 2개' },
    { label: '청담 주얼리 (커플 2개)', value: '약 150만 원부터', sub: '18K 1돈 반지 약 75만 원 × 2개' },
    { label: '명품 브랜드 (커플 2개)', value: '약 288만 원부터', sub: '브랜드 공식가 기준 · 모델·소재에 따라 차이' },
  ],
  example: '웨딩링은 금 시세와 모델·각인·다이아몬드 유무에 따라 가격이 자주 바뀌어요. 매장이나 공식 사이트에서 확인하세요.',
};

// 공식 인스타그램 아이디: insta 값, 없으면 공식 사이트·번호 출처가 인스타그램 프로필 주소일 때 그 아이디
const INSTA_ID = /^[A-Za-z0-9._]{1,30}$/;
const instaFromUrl = (u?: string) => {
  const m = /^https?:\/\/(?:www\.)?instagram\.com\/([A-Za-z0-9._]+)\/?(?:\?.*)?$/.exec(u ?? '');
  return m && !['p', 'reel', 'explore', 'stories'].includes(m[1]) ? m[1] : undefined;
};
export const instaOf = (p: Place): string | undefined => {
  const h = p.insta ?? instaFromUrl(p.site) ?? instaFromUrl(p.phoneSource);
  return h && INSTA_ID.test(h) ? h : undefined;
};
