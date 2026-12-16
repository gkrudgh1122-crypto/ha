// 쿠팡 파트너스 Open API로 글에 나온 상품 가격을 가져와 src/data/prices.json 에 저장해요.
// 실행: COUPANG_ACCESS_KEY=... COUPANG_SECRET_KEY=... node scripts/update-prices.mjs
// 키가 없으면 아무것도 바꾸지 않고 끝나요(사이트는 "가격 보기" 버튼만 보여 줘요).
// GitHub Actions(deploy.yml)가 1시간마다 빌드 전에 이 스크립트를 돌려요.
import { createHmac } from 'node:crypto';
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

const ak = process.env.COUPANG_ACCESS_KEY;
const sk = process.env.COUPANG_SECRET_KEY;
const OUT = 'src/data/prices.json';
if (!ak || !sk) {
  console.log('[prices] 쿠팡 API 키가 없어 가격 갱신을 건너뜁니다.');
  process.exit(0);
}

// 글 frontmatter 에서 쿠팡 링크가 채워진 상품 이름을 모아요 (- name: "..." 다음에 coupang: "링크")
const dir = 'src/content/posts';
const names = new Set();
for (const f of readdirSync(dir).filter((f) => f.endsWith('.md'))) {
  const fm = readFileSync(`${dir}/${f}`, 'utf8').split(/^---$/m)[1] ?? '';
  for (const block of fm.split(/\n\s*- name: /).slice(1)) {
    const name = block.match(/^"([^"]+)"/)?.[1];
    const link = block.match(/\n\s*coupang: "([^"]*)"/)?.[1];
    if (name && link) names.add(name);
  }
}

const HOST = 'https://api-gateway.coupang.com';
const PATH = '/v2/providers/affiliate_open_api/apis/openapi/products/search';
function auth(method, path, query) {
  const d = new Date().toISOString().replace(/[-:]/g, '').slice(2, 15) + 'Z'; // yyMMddTHHmmssZ
  const sig = createHmac('sha256', sk).update(d + method + path + query).digest('hex');
  return `CEA algorithm=HmacSHA256, access-key=${ak}, signed-date=${d}, signature=${sig}`;
}

const old = JSON.parse(readFileSync(OUT, 'utf8'));
const items = { ...old.items };
const now = new Date().toISOString();
for (const name of names) {
  const query = `keyword=${encodeURIComponent(name)}&limit=1`;
  try {
    const res = await fetch(`${HOST}${PATH}?${query}`, { headers: { Authorization: auth('GET', PATH, query) } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const top = (await res.json())?.data?.productData?.[0];
    // productImage: 쿠팡이 파트너스에게 쓰라고 주는 공식 상품 대표 이미지 (https 주소만 저장)
    const image = typeof top?.productImage === 'string' && top.productImage.startsWith('https://') ? top.productImage : undefined;
    if (top?.productPrice) items[name] = { price: top.productPrice, matched: top.productName, at: now, ...(image ? { image } : {}) };
    else console.log(`[prices] 결과 없음: ${name}`);
  } catch (e) {
    console.log(`[prices] 실패(이전 값 유지): ${name} — ${e.message}`);
  }
  await new Promise((r) => setTimeout(r, 1200)); // 호출 제한 여유
}
writeFileSync(OUT, JSON.stringify({ updatedAt: now, items }, null, 2) + '\n');
console.log(`[prices] ${Object.keys(items).length}개 저장`);
