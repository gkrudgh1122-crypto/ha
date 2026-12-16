// 혼수 가전·가구 품목 분류. 상품의 kind 값이 kinds 에 있으면 그 품목 페이지에 나와요.
export interface HomeItem {
  id: string;
  label: string;
  group: '가전' | '가구';
  kinds: string[];
  image: string;
  desc: string;
}

export const homeItems: HomeItem[] = [
  { id: 'tv', label: 'TV', group: '가전', kinds: ['TV'], image: 'images/products/tv.jpg', desc: '거실 크기에 맞는 화면 크기와 패널 고르기' },
  { id: 'washer', label: '세탁기·건조기', group: '가전', kinds: ['세탁·건조', '세탁기', '건조기'], image: 'images/products/washer-combo.jpg', desc: '일체형 콤보와 세탁기·건조기 세트' },
  { id: 'fridge', label: '냉장고', group: '가전', kinds: ['냉장고'], image: 'images/products/fridge-french-door.jpg', desc: '양문형·4도어 용량과 설치 공간' },
  { id: 'robot', label: '로봇청소기', group: '가전', kinds: ['로봇청소기'], image: 'images/products/robot-vacuum-white.jpg', desc: '물걸레·자동 먼지 비움 올인원' },
  { id: 'bed', label: '침대·매트리스', group: '가구', kinds: ['매트리스', '침대 프레임', '침대'], image: 'images/products/mattress-bedroom.jpg', desc: '매트리스와 프레임, 퀸·킹 사이즈' },
  { id: 'sofa', label: '소파', group: '가구', kinds: ['소파'], image: 'images/products/sofa-fabric.jpg', desc: '생활방수 패브릭·가죽 3인용' },
  { id: 'table', label: '식탁', group: '가구', kinds: ['식탁'], image: 'images/products/dining-table-ceramic.jpg', desc: '2~4인용 세라믹·원목 식탁' },
  { id: 'storage', label: '옷장·드레스룸', group: '가구', kinds: ['수납', '드레스룸'], image: 'images/products/wardrobe-sliding.jpg', desc: '슬라이딩 옷장과 시스템 행거' },
  { id: 'living', label: '거실장·협탁', group: '가구', kinds: ['거실장', '협탁'], image: 'images/products/tv-stand.jpg', desc: 'TV 거실장과 침실 협탁' },
];
