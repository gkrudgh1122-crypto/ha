import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages 주소: https://gkrudgh1122-crypto.github.io/ha/
// 나중에 도메인을 연결하면 site를 그 도메인으로 바꾸고 base를 지우면 돼요.
export default defineConfig({
  site: 'https://gkrudgh1122-crypto.github.io',
  base: '/ha',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
