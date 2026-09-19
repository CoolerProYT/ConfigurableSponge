import { defineConfig } from 'vitepress'

// GitHub Pages serves a project site from /<repository>/. For a custom domain or a user site, build with DOCS_BASE=/.
const base = process.env.DOCS_BASE ?? '/ConfigurableSponge/'
const SPONGE_ICON = 'https://storage.googleapis.com/coolerpromc/textures/minecraft/sponge.png'

export default defineConfig({
  lang: 'en-US',
  title: 'Configurable Sponge',
  description: 'Change how far a sponge reaches and how much water it absorbs in Minecraft 26.1.2, on Fabric and NeoForge.',
  base,
  cleanUrls: true,
  srcExclude: ['README.md'],
  head: [['link', { rel: 'icon', type: 'image/png', href: SPONGE_ICON }]],
  themeConfig: {
    logo: { src: SPONGE_ICON, alt: '' },
    nav: [
      { text: 'Guide', link: '/guide/getting-started', activeMatch: '/guide/' },
      { text: 'Configuration', link: '/guide/configuration' },
      { text: 'Simulator', link: '/guide/simulator' },
      { text: 'FAQ', link: '/faq' },
    ],
    sidebar: [
      {
        text: 'Guide',
        items: [
          { text: 'Getting started', link: '/guide/getting-started' },
          { text: 'Configuration', link: '/guide/configuration' },
          { text: 'How the sponge works', link: '/guide/how-it-works' },
          { text: 'Simulator', link: '/guide/simulator' },
        ],
      },
      { text: 'FAQ', link: '/faq' },
    ],
    search: { provider: 'local' },
    outline: { level: [2, 3] },
    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Configurable Sponge by CoolerProMC',
    },
  },
})
