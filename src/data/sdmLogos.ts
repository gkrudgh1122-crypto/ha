// 스드메 업체 대표 마크: 각 업체 공식 사이트·공식 인스타에서 확인한 로고예요.
// 공식 로고를 확인하지 못한 곳은 기존 기본 심볼(업체명 첫 글자)로 보여 줘요.
// dark: 흰색 로고라서 어두운 분홍~라일락 배경 위에 올려야 잘 보이는 경우

export interface SdmLogo {
  src: string;
  dark?: boolean;
}

export const sdmLogos: Record<string, SdmLogo> = {
  'studio-1': { src: 'images/sdm/logos/studio-1.svg' }, // 루미에스튜디오
  'studio-2': { src: 'images/sdm/logos/studio-2.svg' }, // 메리드하우스
  'studio-3': { src: 'images/sdm/logos/studio-3.svg' }, // 어바웃제인
  'studio-4': { src: 'images/sdm/logos/studio-4.svg' }, // 에밀리스튜디오
  'studio-5': { src: 'images/sdm/logos/studio-5.svg' }, // 피아 스튜디오
  'studio-6': { src: 'images/sdm/logos/studio-6.svg' }, // 더청담 스튜디오
  'studio-7': { src: 'images/sdm/logos/studio-7.svg', dark: true }, // 더브라이드
  'studio-8': { src: 'images/sdm/logos/studio-8.svg', dark: true }, // 가을스튜디오
  'studio-9': { src: 'images/sdm/logos/studio-9.svg' }, // 어반스튜디오
  'studio-10': { src: 'images/sdm/logos/studio-10.svg' }, // ST정우스튜디오
  'studio-11': { src: 'images/sdm/logos/studio-11.svg' }, // 구호스튜디오
  'dress-2': { src: 'images/sdm/logos/dress-2.svg' }, // 모니카블랑쉬
  'dress-4': { src: 'images/sdm/logos/dress-4.svg' }, // 위드브라이드
  'dress-5': { src: 'images/sdm/logos/dress-5.svg' }, // 브라이드벨라
  'dress-6': { src: 'images/sdm/logos/dress-6.svg' }, // 케이트린
  'dress-7': { src: 'images/sdm/logos/dress-7.svg' }, // 셀레네웨딩
  'dress-8': { src: 'images/sdm/logos/dress-8.svg' }, // 비비드블랑
  'dress-9': { src: 'images/sdm/logos/dress-9.svg' }, // 소유브라이덜
  'makeup-1': { src: 'images/sdm/logos/makeup-1.svg' }, // 겐그레아
  'makeup-2': { src: 'images/sdm/logos/makeup-2.svg' }, // 로나
  'makeup-3': { src: 'images/sdm/logos/makeup-3.svg' }, // 메이븐
  'makeup-4': { src: 'images/sdm/logos/makeup-4.svg' }, // 앤드뮤
  'makeup-7': { src: 'images/sdm/logos/makeup-7.svg' }, // 헤움
  'makeup-8': { src: 'images/sdm/logos/makeup-8.svg' }, // 히엘
  'makeup-9': { src: 'images/sdm/logos/makeup-9.svg' }, // 애브뉴준오 청담
  'makeup-10': { src: 'images/sdm/logos/makeup-10.svg' }, // 제니하우스 청담힐
  'snap-1': { src: 'images/sdm/logos/snap-1.svg' }, // 바이모먼트
  'snap-2': { src: 'images/sdm/logos/snap-2.svg' }, // 리엘로 스냅
  'snap-3': { src: 'images/sdm/logos/snap-3.svg' }, // 사계절스튜디오
  'snap-4': { src: 'images/sdm/logos/snap-4.svg' }, // 까미유스냅
  'snap-5': { src: 'images/sdm/logos/snap-5.svg' }, // 소호스튜디오
  'snap-6': { src: 'images/sdm/logos/snap-6.svg' }, // 언아더데이
  'snap-7': { src: 'images/sdm/logos/snap-7.svg' }, // 라뮤즈스튜디오
  'snap-8': { src: 'images/sdm/logos/snap-8.svg' }, // 프롬딜라이트
};
