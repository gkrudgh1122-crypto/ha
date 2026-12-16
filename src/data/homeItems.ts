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
  { id: 'tv', label: 'TV', group: 'big', kinds: ['TV'], image: 'images/products/tv.jpg', desc: '거실 크기에 맞는 화면 크기와 패널 고르기' },
  { id: 'washer', label: '세탁기·건조기', group: 'big', kinds: ['세탁·건조', '세탁기', '건조기'], image: 'images/products/washer-combo.jpg', desc: '일체형 콤보와 세탁기·건조기 세트' },
  { id: 'fridge', label: '냉장고', group: 'big', kinds: ['냉장고', '김치냉장고'], image: 'images/products/fridge-french-door.jpg', desc: '양문형·4도어 용량과 설치 공간' },
  { id: 'aircon', label: '에어컨', group: 'big', kinds: ['에어컨'], desc: '스탠드·벽걸이, 2in1 세트' },
  // 주방가전
  { id: 'ricecooker', label: '밥솥', group: 'kitchen', kinds: ['밥솥'], desc: 'IH 압력밥솥, 2인 가구용 6인분' },
  { id: 'airfryer', label: '에어프라이어', group: 'kitchen', kinds: ['에어프라이어'], desc: '바스켓형·오븐형 에어프라이어' },
  { id: 'microwave', label: '전자레인지·오븐', group: 'kitchen', kinds: ['전자레인지', '오븐'], desc: '단순 데우기용부터 광파오븐까지' },
  { id: 'dishwasher', label: '식기세척기', group: 'kitchen', kinds: ['식기세척기'], desc: '6인용 카운터탑·12인용 빌트인' },
  { id: 'coffee', label: '커피머신·전기포트', group: 'kitchen', kinds: ['커피머신', '전기포트'], desc: '캡슐 커피머신과 전기포트' },
  // 생활가전
  { id: 'robot', label: '로봇청소기', group: 'life', kinds: ['로봇청소기'], image: 'images/products/robot-vacuum-white.jpg', desc: '물걸레·자동 먼지 비움 올인원' },
  { id: 'vacuum', label: '무선청소기', group: 'life', kinds: ['무선청소기', '청소기'], desc: '스틱형 무선청소기' },
  { id: 'airpurifier', label: '공기청정기', group: 'life', kinds: ['공기청정기'], desc: '거실용 공기청정기' },
  // 가구
  { id: 'bed', label: '침대·매트리스', group: 'furniture', kinds: ['매트리스', '침대 프레임', '침대'], image: 'images/products/mattress-bedroom.jpg', desc: '매트리스와 프레임, 퀸·킹 사이즈' },
  { id: 'sofa', label: '소파', group: 'furniture', kinds: ['소파'], image: 'images/products/sofa-fabric.jpg', desc: '생활방수 패브릭·가죽 3인용' },
  { id: 'table', label: '식탁', group: 'furniture', kinds: ['식탁'], image: 'images/products/dining-table-ceramic.jpg', desc: '2~4인용 세라믹·원목 식탁' },
  { id: 'storage', label: '옷장·드레스룸', group: 'furniture', kinds: ['수납', '드레스룸'], image: 'images/products/wardrobe-sliding.jpg', desc: '슬라이딩 옷장과 시스템 행거' },
  { id: 'living', label: '거실장·협탁', group: 'furniture', kinds: ['거실장', '협탁'], image: 'images/products/tv-stand.jpg', desc: 'TV 거실장과 침실 협탁' },
  // 주방용품
  { id: 'dishes', label: '그릇세트', group: 'kitchenware', kinds: ['그릇세트', '식기'], desc: '2인·4인 홈세트 식기' },
  { id: 'cutlery', label: '수저세트', group: 'kitchenware', kinds: ['수저세트', '커트러리'], desc: '스테인리스 수저·커트러리 세트' },
  { id: 'cookware', label: '냄비·프라이팬', group: 'kitchenware', kinds: ['냄비', '프라이팬', '냄비·프라이팬'], desc: '인덕션 겸용 냄비·프라이팬 세트' },
  { id: 'knife', label: '칼·도마', group: 'kitchenware', kinds: ['칼', '도마', '칼·도마'], desc: '식도 세트와 위생 도마' },
];

export const groupOf = (id: string) => homeGroups.find((g) => g.id === id);
