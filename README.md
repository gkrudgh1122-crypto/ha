# ha: 결혼 준비 정보 사이트 (라이프노트)

결혼 준비 정보(결혼식장, 스드메, 혼주한복, 답례품)로 방문자를 모으고, 혼수 가전·가구와 신혼여행 제휴 링크로 수익을 내는 사이트입니다. Astro로 만든 정적 사이트이며 GitHub Pages에 배포합니다.

- 혼수 가전·가구: 쿠팡 파트너스, 오늘의집
- 신혼여행: 아고다, 트립닷컴(숙소·항공권)

## 사이트 주소

GitHub Pages를 켜면 https://gkrudgh1122-crypto.github.io/ha/ 에서 열립니다. `main`에 올릴 때마다 자동으로 다시 배포됩니다.

## 폴더 구성

| 경로 | 내용 |
|---|---|
| `src/content/posts/` | 글 (Markdown, 한 글 = 한 파일) |
| `src/data/site.ts` | 사이트 이름, 카테고리, 항공권 제휴 링크, 애드센스, 문의 이메일 |
| `src/pages/` | 페이지 (메인, 카테고리, 글, 소개, 개인정보처리방침, 문의) |
| `public/images/` | 사이트 이미지 |
| `design/` | 처음 만든 디자인 시안 (참고용) |

## 글 추가하기

`src/content/posts/`에 `영문-주소.md` 파일을 만들고 맨 위에 정보를 적습니다.

```yaml
---
title: "글 제목"
description: "목록과 검색 결과에 보일 한 줄 설명"
category: wedding   # wedding / home / honeymoon
sub: hall           # 결혼 준비 글만: hall / sdm / hanbok / gift
date: 2026-12-15
image: images/card1.jpg
products:           # 가전·가구 글: 제품마다 쿠팡·오늘의집 버튼이 생겨요
  - name: "제품명"
    kind: "냉장고"
    point: "추천 이유 한 줄"
    coupang: "https://link.coupang.com/a/..."
    ohou: ""
stays:              # 신혼여행 글: 숙소마다 아고다·트립닷컴 버튼이 생겨요
  - name: "숙소 이름"
    area: "지역"
    agoda: ""
    tripcom: ""
---
본문...
```

- 링크를 비워 두면 버튼이 "링크 준비 중"으로 보이고 눌리지 않습니다.
- 제품이 있는 글에는 쿠팡 파트너스 대가성 문구가 글 맨 위에 자동으로 들어갑니다.
- `draft: true`를 넣으면 사이트에 보이지 않습니다.
- 본문에서 `~`를 두 번 쓰면 취소선이 되므로 `\~`로 씁니다.

## 내 컴퓨터에서 미리 보기

```bash
npm install
npm run dev
```

## 지켜야 할 것

- 클릭 없이 이동시키는 링크, 더보기 배너, 플로팅 배너는 쓰지 않습니다.
- 버튼에 "최저가"라는 표현은 쓰지 않습니다.
- 가격은 자주 바뀌므로 글에는 가격대만 적습니다.
- 애드센스 승인 전에는 `site.ts`의 `adsenseClient`를 비워 둡니다. 비어 있으면 광고 자리가 보이지 않습니다.
