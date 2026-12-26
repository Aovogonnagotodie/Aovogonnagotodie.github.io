import { defineConfig } from 'vitepress'

// GitHub Pages 项目站点需为 /<仓库名>/，由部署工作流通过 DOCS_BASE 注入；本地与用户站点默认根路径
const base = process.env.DOCS_BASE || '/'

export default defineConfig({
  lang: 'zh-CN',
  title: 'Aovo',
  titleTemplate: ':title · Aovo',
  description: 'Aovo 个人项目中心与 AovoCL 文档',
  base,
  lastUpdated: true,
  metaChunk: true,
  head: [
    ['meta', { name: 'theme-color', content: '#2f6feb' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}favicon.svg` }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'Aovo 项目中心' }],
    ['meta', { property: 'og:description', content: 'Aovo 个人项目中心 —— 汇集项目、工具与文档的统一入口' }],
    ['meta', { property: 'og:image', content: `${base}logo-hero.svg` }]
  ],
  themeConfig: {
    logo: { src: '/logo.svg', alt: 'Aovo' },
    nav: [
      { text: '首页', link: '/' },
      { text: 'AovoCL 文档', link: '/aovocl/' },
      { text: '下载', link: '/aovocl/download' },
      { text: '指南', link: '/aovocl/guide/getting-started', activeMatch: '/aovocl/guide/' },
      { text: '参考', link: '/aovocl/reference/architecture', activeMatch: '/aovocl/reference/' },
      { text: 'tools.json', link: '/tools.json' }
    ],
    sidebar: {
      '/aovocl/': [
        {
          text: '开始',
          items: [
            { text: '文档首页', link: '/aovocl/' },
            { text: '下载启动器', link: '/aovocl/download' },
            { text: '快速开始', link: '/aovocl/guide/getting-started' }
          ]
        },
        {
          text: '指南',
          items: [
            { text: '版本管理', link: '/aovocl/guide/version-manager' },
            { text: '常见问题', link: '/aovocl/guide/faq' }
          ]
        },
        {
          text: '参考',
          items: [
            { text: '项目架构', link: '/aovocl/reference/architecture' },
            { text: 'tools.json 索引', link: '/aovocl/reference/tools-json' }
          ]
        },
        {
          text: '导航',
          items: [{ text: '← Aovo 项目中心', link: '/' }]
        }
      ]
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/Aovogonnagotodie/Aovogonnagotodie.github.io' }
    ],
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索文档',
            buttonAriaLabel: '搜索文档'
          },
          modal: {
            noResultsText: '没有找到相关结果',
            resetButtonTitle: '清除搜索条件',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭'
            }
          }
        }
      }
    },
    outline: {
      level: [2, 3],
      label: '本页目录'
    },
    docFooter: {
      prev: '上一页',
      next: '下一页'
    },
    lastUpdated: {
      text: '最后更新',
      formatOptions: { dateStyle: 'short', timeStyle: 'short' }
    },
    darkModeSwitchLabel: '外观',
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '目录',
    notFound: {
      title: '页面不存在',
      quote: '这个地址没有对应的页面，可能是链接过期或输入有误。',
      linkText: '返回首页',
      linkLabel: '回到首页'
    },
    footer: {
      message: '基于 Markdown 构建，构建产物为纯静态文件',
      copyright: 'Aovo'
    }
  }
})