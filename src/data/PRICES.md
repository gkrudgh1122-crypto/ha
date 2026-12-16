# src/data/prices.json 형식 (가격·대표 사진 자동 갱신)

누가 써도 같은 형식이에요: 집 PC 쿠팡 워커(지금), 쿠팡 파트너스 Open API(`scripts/update-prices.mjs`, 누적 수익 15만 원 승인 후 키를 넣으면).

```json
{
  "updatedAt": "2026-12-16T15:00:00.000Z",
  "items": {
    "글에 적힌 상품 이름(name)과 똑같이": {
      "price": 409000,
      "at": "2026-12-16T15:00:00.000Z",
      "image": "https://thumbnail6.coupangcdn.com/....jpg",
      "matched": "쿠팡 상품명(선택)"
    }
  }
}
```

- 키는 글 frontmatter `products[].name` 과 글자 하나까지 같아야 해요.
- `image` 는 **쿠팡 대표 상품 이미지**(검색·상품 페이지 맨 위 대표 사진) 주소만 넣어요. 상세 설명 속 판매자 사진은 저작권 문제로 쓰지 않아요.
- 사이트는 `https://` 이고 호스트가 `coupangcdn.com` 으로 끝날 때만 그 사진을 써요. 아니면 기존 예시 이미지를 보여 줘요 (`src/data/productImage.ts`).
- `price` 가 있으면 "쿠팡 · ○월 ○일 ○시 기준" 가격으로 보여 줘요.
