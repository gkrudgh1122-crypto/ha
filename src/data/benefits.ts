// 업체별 혜택 모음 데이터.
// 업체가 실제로 공개한 혜택(공식 홈페이지·공식 SNS 등에서 확인한 것)만 넣어요.
// 확인한 혜택이 없으면 절대 지어내지 말고 비워 두세요. (비어 있으면 혜택 화면은 내비게이션·홈에서 숨겨져요)
export interface Benefit {
  id: string;
  vendor: string;   // 업체명
  area?: string;    // 지역 (예: '서울 강남')
  benefit: string;  // 혜택 내용 (큰 글씨로 보여 줄 한 줄)
  period?: string;  // 기간 (예: '~2026.12.31')
  logo?: string;    // 로고 이미지 (public 기준 경로, 예: 'images/logos/xxx.png')
  href?: string;    // 혜택 상세 또는 업체 페이지 주소
  source?: string;  // 확인한 공개 출처 주소
}

export const benefits: Benefit[] = [];

// 카드 맨 아래 안내 문구
export const benefitNote = '혜택은 업체가 정하고 바뀔 수 있어요';
