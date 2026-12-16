import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['wedding', 'home', 'honeymoon']),
    // 결혼 준비 글만: hall(결혼식장) / sdm(스드메) / hanbok(혼주한복) / gift(답례품)
    sub: z.enum(['hall', 'sdm', 'suit', 'ring', 'hanbok', 'gift', 'cost']).optional(),
    date: z.coerce.date(),
    image: z.string().optional(),
    draft: z.boolean().default(false),
    // 신혼여행 글만: 나라별 목록에 쓰는 값
    country: z.string().optional(),   // 예: 인도네시아 · 발리
    region: z.enum(['유럽', '호주', '미국', '동남아', '태평양', '인도양', '중동', '중남미']).optional(),
    places: z.string().optional(),    // 예: 우붓 · 누사두아 · 울루와뚜
    flight: z.string().optional(),    // 예: 직항 약 7시간
    // 가전·가구 제품 박스. coupang / ohou 에 제휴 링크를 넣으면 버튼이 켜져요.
    products: z
      .array(
        z.object({
          name: z.string(),
          kind: z.string().optional(),
          point: z.string().optional(),
          image: z.string().optional(),
          // 확인한 판매가와 확인 날짜 (예: price: 1590000, priceAt: 2026-12-16). 둘 다 있을 때만 화면에 보여요.
          price: z.number().optional(),
          priceAt: z.coerce.date().optional(),
          coupang: z.string().default(''),
          ohou: z.string().default(''),
        }),
      )
      .default([]),
    // 신혼여행 숙소 박스. agoda / tripcom 에 제휴 링크를 넣으면 버튼이 켜져요.
    stays: z
      .array(
        z.object({
          name: z.string(),
          area: z.string().optional(),
          // 성급·평점 배지. 예: "5성급 · 구글 4.8"
          rating: z.string().optional(),
          point: z.string().optional(),
          image: z.string().optional(),
          agoda: z.string().default(''),
          tripcom: z.string().default(''),
        }),
      )
      .default([]),
    // 신혼여행 글만: 도시를 옮길 때 구간마다 숙소를 더 찾아볼 수 있는 버튼. agoda / tripcom 에 그 도시 숙소 목록 제휴 링크를 넣어요.
    legs: z
      .array(
        z.object({
          city: z.string(),
          note: z.string().optional(),   // 예: 2~3박, 해변 리조트 위주
          agoda: z.string().default(''),
          tripcom: z.string().default(''),
        }),
      )
      .default([]),
  }),
});

export const collections = { posts };
