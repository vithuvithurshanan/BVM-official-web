import { defineConfig } from 'vite'
import { resolve } from 'node:path'

export default defineConfig({
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        terms: resolve(__dirname, 'terms.html'),
        privacy: resolve(__dirname, 'privacy.html'),
        blog: resolve(__dirname, 'blog.html'),
        post1: resolve(__dirname, 'blog-vavuniya-business-websites.html'),
        post2: resolve(__dirname, 'blog-flutter-cross-platform.html'),
        post3: resolve(__dirname, 'blog-custom-software-signs.html'),
        post4: resolve(__dirname, 'blog-ai-small-business.html'),
        post5: resolve(__dirname, 'blog-ui-ux-design-trends.html'),
        post6: resolve(__dirname, 'blog-local-seo-google-maps.html'),
        blogLankaQr: resolve(__dirname, 'blog-lankaqr-sme-lending.html'),
        blogSupplyChain: resolve(__dirname, 'blog-supply-chain-attack-2026.html'),
        blogAiAgents: resolve(__dirname, 'blog-ai-agents-2027.html'),
        blogSeoGuide: resolve(__dirname, 'blog-seo-aeo-geo-guide.html'),
      },
    },
  },
});
