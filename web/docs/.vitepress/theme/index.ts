import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import { withBase } from 'vitepress'
import PortalHome from './components/PortalHome.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('PortalHome', PortalHome)
  },
  Layout() {
    return h(DefaultTheme.Layout, null, {
      // AovoCL 文档首页 Hero 上方的版本徽标
      'home-hero-info-before': () =>
        h('a', { class: 'hero-badge', href: withBase('/aovocl/download.html') }, [
          h('span', { class: 'hero-badge__dot' }),
          h('span', { class: 'hero-badge__text' }, 'v0.2.7 已发布'),
          h('span', { class: 'hero-badge__sep' }, '·'),
          h('span', { class: 'hero-badge__note' }, '自带 .NET 运行时')
        ])
    })
  }
}