import { defineConfig } from 'blume'

export default defineConfig({
  title: 'Nitro Google Mobile Ads',
  description: 'Integrate Google Mobile Ads and AdMob mediation into NitroUI apps on iOS and Android.',
  github: { owner: 'kazutoyo', repo: 'nitro-google-mobile-ads', branch: 'main' },
  content: {
    root: '..',
    include: [
      'docs/**/*.md',
      'packages/nitro-google-mobile-ads/{README,MEDIATION}.md',
    ],
  },
  deployment: {
    site: 'https://kazutoyo.github.io',
    base: '/nitro-google-mobile-ads',
  },
})
