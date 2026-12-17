// 혼수 가전·가구 품목 분류. 상품의 kind 값이 kinds 에 있으면 그 품목 페이지에 나와요.
export const homeGroups = [
  { id: 'big', label: '대형가전' },
  { id: 'kitchen', label: '주방가전' },
  { id: 'life', label: '생활가전' },
  { id: 'furniture', label: '가구' },
  { id: 'kitchenware', label: '주방용품' },
] as const;
export type HomeGroupId = (typeof homeGroups)[number]['id'];

export interface HomeItem {
  id: string;
  label: string;
  group: HomeGroupId;
  kinds: string[];
  image?: string;
  desc: string;
}

export const homeItems: HomeItem[] = [
  // 대형가전
  { id: 'tv', label: 'TV', group: 'big', kinds: ['TV'], desc: '거실 크기에 맞는 화면 크기와 패널 고르기' },
  { id: 'washer', label: '세탁기·건조기', group: 'big', kinds: ['세탁·건조', '세탁기', '건조기'], desc: '일체형 콤보와 세탁기·건조기 세트' },
  { id: 'fridge', label: '냉장고', group: 'big', kinds: ['냉장고'], desc: '양문형·4도어 용량과 설치 공간' },
  { id: 'kimchi', label: '김치냉장고', group: 'big', kinds: ['김치냉장고'], desc: '스탠드형·뚜껑형 김치냉장고' },
  { id: 'aircon', label: '에어컨', group: 'big', kinds: ['에어컨'], desc: '스탠드·벽걸이, 2in1 세트' },
  // 주방가전
  { id: 'ricecooker', label: '밥솥', group: 'kitchen', kinds: ['밥솥'], desc: 'IH 압력밥솥, 2인 가구용 6인분' },
  { id: 'airfryer', label: '에어프라이어', group: 'kitchen', kinds: ['에어프라이어'], desc: '바스켓형·오븐형 에어프라이어' },
  { id: 'microwave', label: '전자레인지·오븐', group: 'kitchen', kinds: ['전자레인지', '오븐'], desc: '단순 데우기용부터 광파오븐까지' },
  { id: 'dishwasher', label: '식기세척기', group: 'kitchen', kinds: ['식기세척기'], desc: '6인용 카운터탑·12인용 빌트인' },
  { id: 'coffee', label: '커피머신·전기포트', group: 'kitchen', kinds: ['커피머신', '전기포트'], desc: '캡슐 커피머신과 전기포트' },
  { id: 'induction', label: '인덕션·전기레인지', group: 'kitchen', kinds: ['인덕션', '전기레인지'], desc: '2구·3구 인덕션과 하이브리드' },
  { id: 'waterpurifier', label: '정수기', group: 'kitchen', kinds: ['정수기'], desc: '직수형 냉온정수기' },
  { id: 'blender', label: '믹서기·토스터', group: 'kitchen', kinds: ['믹서기', '블렌더', '토스터'], desc: '블렌더와 토스터 등 소형 주방가전' },
  { id: 'juicer', label: '착즙기·제빵기', group: 'kitchen', kinds: ['착즙기', '제빵기'], desc: '착즙기와 홈베이킹 제빵기' },
  // 생활가전
  { id: 'robot', label: '로봇청소기', group: 'life', kinds: ['로봇청소기'], desc: '물걸레·자동 먼지 비움 올인원' },
  { id: 'vacuum', label: '무선청소기', group: 'life', kinds: ['무선청소기', '청소기'], desc: '스틱형 무선청소기' },
  { id: 'airpurifier', label: '공기청정기', group: 'life', kinds: ['공기청정기'], desc: '거실용 공기청정기' },
  { id: 'styler', label: '의류관리기·스팀다리미', group: 'life', kinds: ['의류관리기', '스팀다리미', '다리미'], desc: '의류관리기와 스팀다리미' },
  { id: 'humid', label: '제습기·가습기', group: 'life', kinds: ['제습기', '가습기'], desc: '장마철 제습기와 겨울 가습기' },
  { id: 'fan', label: '선풍기·서큘레이터', group: 'life', kinds: ['선풍기', '서큘레이터'], desc: 'BLDC 선풍기와 서큘레이터' },
  { id: 'soundbar', label: '사운드바·스피커', group: 'life', kinds: ['사운드바', '스피커'], desc: 'TV 사운드바와 블루투스 스피커' },
  { id: 'heater', label: '전기히터·온풍기', group: 'life', kinds: ['전기히터', '온풍기'], desc: '겨울철 보조 난방 전기히터·온풍기' },
  // 가구
  { id: 'bed', label: '침대·매트리스', group: 'furniture', kinds: ['매트리스', '침대 프레임', '침대'], image: 'images/products/mattress-bedroom.jpg', desc: '매트리스와 프레임, 퀸·킹 사이즈' },
  { id: 'sofa', label: '소파', group: 'furniture', kinds: ['소파'], desc: '생활방수 패브릭·가죽 3인용' },
  { id: 'table', label: '식탁', group: 'furniture', kinds: ['식탁'], desc: '2~4인용 세라믹·원목 식탁' },
  { id: 'storage', label: '옷장·드레스룸', group: 'furniture', kinds: ['수납', '드레스룸'], desc: '슬라이딩 옷장과 시스템 행거' },
  { id: 'living', label: '거실장', group: 'furniture', kinds: ['거실장'], desc: 'TV 거실장·수납장' },
  { id: 'nightstand', label: '협탁', group: 'furniture', kinds: ['협탁'], desc: '침대 옆 협탁·사이드테이블' },
  { id: 'vanity', label: '화장대', group: 'furniture', kinds: ['화장대'], desc: '수납형·스툴 포함 화장대' },
  { id: 'desk', label: '책상·의자', group: 'furniture', kinds: ['책상', '의자'], desc: '홈오피스 책상과 의자' },
  { id: 'bedding', label: '침구·커튼', group: 'furniture', kinds: ['침구', '이불', '커튼'], desc: '호텔식 침구 세트와 암막 커튼' },
  { id: 'lighting', label: '조명·스탠드', group: 'furniture', kinds: ['조명', '스탠드'], desc: '거실·침실 조명과 플로어 스탠드' },
  // 주방용품
  { id: 'dishes', label: '그릇세트', group: 'kitchenware', kinds: ['그릇세트', '식기'], desc: '2인·4인 홈세트 식기' },
  { id: 'cutlery', label: '수저세트', group: 'kitchenware', kinds: ['수저세트', '커트러리'], desc: '스테인리스 수저·커트러리 세트' },
  { id: 'cookware', label: '냄비·프라이팬', group: 'kitchenware', kinds: ['냄비', '프라이팬', '냄비·프라이팬'], desc: '인덕션 겸용 냄비·프라이팬 세트' },
  { id: 'knife', label: '칼·도마', group: 'kitchenware', kinds: ['칼', '도마', '칼·도마'], desc: '식도 세트와 위생 도마' },
  { id: 'container', label: '밀폐용기', group: 'kitchenware', kinds: ['밀폐용기'], desc: '유리·스테인리스 밀폐용기 세트' },
  { id: 'cups', label: '컵·유리잔', group: 'kitchenware', kinds: ['컵', '유리잔', '머그'], desc: '머그·유리컵·와인잔 세트' },
  { id: 'kitchentools', label: '조리도구·주방소품', group: 'kitchenware', kinds: ['조리도구', '주방소품'], desc: '뒤집개·국자 세트, 식기건조대' },
  { id: 'tumbler', label: '텀블러·보온병', group: 'kitchenware', kinds: ['텀블러', '보온병'], desc: '텀블러와 보온·보냉병' },
];

export const groupOf = (id: string) => homeGroups.find((g) => g.id === id);
