// 찜(하트) 목록: 이 기기 브라우저에만 저장돼요. 여러 개 담을 수 있어요.
// 키 예: 'hall:seoul-1', 'sdm:studio-1'
const KEY = 'lifenote-wish-v1';

export function readWish(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function writeWish(list: string[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    /* 저장이 막힌 브라우저 */
  }
  window.dispatchEvent(new Event('lifenote-wish'));
}

export function toggleWish(key: string): boolean {
  const list = readWish();
  const on = list.includes(key);
  writeWish(on ? list.filter((k) => k !== key) : [...list, key]);
  return !on;
}

export function isWished(key: string): boolean {
  return readWish().includes(key);
}
