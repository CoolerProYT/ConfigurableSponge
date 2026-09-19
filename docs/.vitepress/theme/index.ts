import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import ItemSlot from './components/ItemSlot.vue'
import SpongeSimulator from './components/SpongeSimulator.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('ItemSlot', ItemSlot)
    app.component('SpongeSimulator', SpongeSimulator)
  },
} satisfies Theme
