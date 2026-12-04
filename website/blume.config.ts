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
  navigation: {
    actions: [{ label: 'GitHub', href: 'https://github.com/kazutoyo/nitro-google-mobile-ads' }],
    sidebar: [
      '/',
      '/getting-started',
      '/privacy',
      {
        label: 'Ad formats',
        root: '/formats',
        items: [
          '/formats/banner',
          '/formats/interstitial',
          '/formats/rewarded',
          '/formats/rewarded-interstitial',
          '/formats/app-open',
          '/formats/native',
          '/formats/picture-in-picture',
          '/formats/squeezeback',
        ],
      },
      '/mediation',
    ],
  },
  deployment: {
    site: 'https://kazutoyo.github.io',
    base: '/nitro-google-mobile-ads',
  },
})
