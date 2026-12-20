// 사진 중복 검사: 같은 사진이 사이트에 두 번 이상 들어가면 빌드를 멈춰요.
// 1) src 안에서 같은 images/... 경로를 두 번 이상 쓰면 실패
// 2) images 경로를 템플릿 문자열(${...})로 만들어 돌려 쓰면 실패
// 3) public/images 안에 내용이 똑같은 파일이 두 개 이상이면 실패
// 4) 사진 파일이 비슷해 보이면(축소 해시) 실패. 사진 처리 도구가 없는 곳에서는 이 단계만 건너뛰어요
//    (웨딩홀 로고 마크 images/halls/logos/ 는 흰 바탕에 글씨만 있는 로고가 많아 사진 유사 검사에서 빼요)
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, extname } from 'node:path';
import { createHash } from 'node:crypto';

const root = new URL('..', import.meta.url).pathname;
const walk = (dir) => readdirSync(dir).flatMap((n) => {
  const p = join(dir, n);
  return statSync(p).isDirectory() ? walk(p) : [p];
});
const errors = [];

// 1, 2) 소스에서 이미지 경로 사용
const refs = new Map();
for (const f of walk(join(root, 'src'))) {
  if (!/\.(astro|ts|mjs|js|md|mdx|json)$/.test(f)) continue;
  const text = readFileSync(f, 'utf8');
  const rel = relative(root, f);
  for (const m of text.matchAll(/images\/[A-Za-z0-9_\-/]+\.(?:jpe?g|png|webp|avif)/g)) {
    const list = refs.get(m[0]) ?? [];
    list.push(rel);
    refs.set(m[0], list);
  }
  for (const m of text.matchAll(/images\/[^'"`\s]*\$\{/g)) errors.push(`${rel}: 이미지 경로를 템플릿으로 만들어 돌려 써요 (${m[0]}…). 사진마다 경로를 직접 적어 주세요`);
}
for (const [path, files] of refs) if (files.length > 1) errors.push(`같은 사진을 ${files.length}번 써요: ${path} ← ${files.join(', ')}`);

// 3) 내용이 같은 파일
const imgDir = join(root, 'public', 'images');
const imgs = walk(imgDir).filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(extname(f)));
const byHash = new Map();
for (const f of imgs) {
  const h = createHash('sha256').update(readFileSync(f)).digest('hex');
  const list = byHash.get(h) ?? [];
  list.push(relative(root, f));
  byHash.set(h, list);
}
for (const files of byHash.values()) if (files.length > 1) errors.push(`내용이 똑같은 사진 파일: ${files.join(', ')}`);

// 4) 비슷해 보이는 사진(같은 사진을 다시 저장한 경우). sharp가 있을 때만
let sharp;
try { sharp = (await import('sharp')).default; } catch { sharp = null; }
if (sharp) {
  const hashes = [];
  for (const f of imgs) {
    if (relative(root, f).startsWith('public/images/halls/logos/')) continue;
    try {
      const px = await sharp(f).greyscale().resize(16, 16, { fit: 'fill' }).raw().toBuffer();
      const avg = px.reduce((a, b) => a + b, 0) / px.length;
      hashes.push({ f: relative(root, f), bits: Array.from(px, (v) => (v > avg ? 1 : 0)) });
    } catch { /* 읽을 수 없는 파일은 건너뛰어요 */ }
  }
  for (let i = 0; i < hashes.length; i++) for (let j = i + 1; j < hashes.length; j++) {
    let d = 0;
    for (let k = 0; k < 256; k++) if (hashes[i].bits[k] !== hashes[j].bits[k]) d++;
    if (d <= 8) errors.push(`거의 같은 사진으로 보여요(차이 ${d}/256): ${hashes[i].f}, ${hashes[j].f}`);
  }
}

if (errors.length) {
  console.error(`사진 중복 검사 실패 ${errors.length}건\n- ` + errors.join('\n- '));
  process.exit(1);
}
console.log(`사진 중복 검사 통과: 경로 ${refs.size}개, 파일 ${imgs.length}개${sharp ? ', 유사 사진 검사 포함' : ''}`);
