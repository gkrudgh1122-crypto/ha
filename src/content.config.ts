import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['wedding', 'home', 'honeymoon']),
    // 결혼 준비 글만: hall(결혼식장) / sdm(스드메) / hanbok(혼주한복) / gift(답례품)
    sub: z.enum(['hall', 'sdm', 'hanbok', 'gift']).optional(),
    date: z.coerce.date(),
    image: z.string().optional(),
    draft: z.boolean().default(false),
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
  }),
});

export const collections = { posts };
