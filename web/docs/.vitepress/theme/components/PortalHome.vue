<script setup lang="ts">
import { withBase } from 'vitepress'

const docsHome = withBase('/aovocl/')
const download = withBase('/aovocl/download.html')
const gettingStarted = withBase('/aovocl/guide/getting-started.html')
const faq = withBase('/aovocl/guide/faq.html')
const architecture = withBase('/aovocl/reference/architecture.html')
const toolsJsonDoc = withBase('/aovocl/reference/tools-json.html')
const toolsJson = withBase('/tools.json')
const logo = withBase('/logo.svg')
const iconSpeed = withBase('/icons/speed.svg')
const iconLaunch = withBase('/icons/launch.svg')
const iconAccount = withBase('/icons/account.svg')
const iconCross = withBase('/icons/cross.svg')
const iconVersion = withBase('/icons/version.svg')
</script>

<template>
  <div class="portal">
    <section class="portal-hero">
      <div class="portal-hero__badge">
        <span class="portal-hero__dot"></span>
        <span>Aovo · 个人项目中心</span>
      </div>
      <h1 class="portal-hero__title">
        把做过的项目，<br />
        <span class="portal-hero__grad">收进同一个入口。</span>
      </h1>
      <p class="portal-hero__lead">
        这里汇集我构建的桌面工具、启动器文档与实验项目。选一个方向开始，
        或直接进入 AovoCL 文档站。
      </p>
      <div class="portal-hero__actions">
        <a class="portal-btn portal-btn--brand" href="#projects">浏览项目<span aria-hidden="true">→</span></a>
        <a class="portal-btn" :href="docsHome">AovoCL 文档</a>
        <a
          class="portal-btn portal-btn--ghost"
          href="https://github.com/Aovogonnagotodie"
          target="_blank"
          rel="noopener noreferrer"
        >GitHub</a>
      </div>
      <div class="portal-hero__stats">
        <div class="portal-stat"><strong>3</strong><span>个项目</span></div>
        <div class="portal-stat"><strong>7</strong><span>篇文档</span></div>
        <div class="portal-stat"><strong>1</strong><span>个文档子站</span></div>
      </div>
      <nav class="portal-jump" aria-label="页面内导航">
        <a href="#projects">项目</a>
        <a href="#resources">资源</a>
        <a href="#about">关于本站</a>
      </nav>
    </section>

    <section id="projects" class="portal-section">
      <div class="portal-section__head">
        <div>
          <span class="portal-eyebrow">PROJECTS</span>
          <h2>项目与工具</h2>
          <p>按类型整理的入口：文档子站留在站内，代码仓库直达 GitHub。</p>
        </div>
        <span class="portal-count">03</span>
      </div>
      <div class="portal-grid portal-grid--projects">
        <a class="portal-card portal-card--featured" :href="docsHome">
          <div class="portal-card__top">
            <span class="portal-card__icon"><img :src="logo" alt="" width="30" height="30" loading="lazy" /></span>
            <span class="portal-chip portal-chip--brand">文档子站</span>
          </div>
          <div class="portal-card__body">
            <h3>AovoCL</h3>
            <p>跨平台 Minecraft 启动器。参考 PCL2 架构，Windows / Linux / macOS 通用，原版一键启动。</p>
          </div>
          <div class="portal-card__meta">
            <span>下载 · 指南 · 参考</span>
            <span class="portal-card__arrow" aria-hidden="true">→</span>
          </div>
        </a>

        <a
          class="portal-card"
          href="https://github.com/Aovogonnagotodie/Aovow"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div class="portal-card__top">
            <span class="portal-card__mono">W</span>
            <span class="portal-chip">桌面应用</span>
          </div>
          <div class="portal-card__body">
            <h3>Aovow Workstation</h3>
            <p>面向日常任务效率的桌面工作台，集成工具注册、登录状态与可扩展页面。</p>
          </div>
          <div class="portal-card__meta">
            <span>GitHub 仓库</span>
            <span class="portal-card__arrow" aria-hidden="true">→</span>
          </div>
        </a>

        <a
          class="portal-card"
          href="https://github.com/Aovogonnagotodie/IMRS"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div class="portal-card__top">
            <span class="portal-card__mono portal-card__mono--alt">I</span>
            <span class="portal-chip">规划中</span>
          </div>
          <div class="portal-card__body">
            <h3>IMRS</h3>
            <p>Integrated Multi-Age Review System，多年龄段综合评审系统。</p>
          </div>
          <div class="portal-card__meta">
            <span>GitHub 仓库</span>
            <span class="portal-card__arrow" aria-hidden="true">→</span>
          </div>
        </a>
      </div>
    </section>

    <section id="resources" class="portal-section">
      <div class="portal-section__head">
        <div>
          <span class="portal-eyebrow">RESOURCES</span>
          <h2>文档与资源</h2>
          <p>常用入口直达 AovoCL 文档与站点索引，不必逐层寻找。</p>
        </div>
        <span class="portal-count">06</span>
      </div>
      <div class="portal-grid portal-grid--resources">
        <a class="portal-resource" :href="download">
          <span class="portal-resource__icon"><img :src="iconSpeed" alt="" width="22" height="22" loading="lazy" /></span>
          <span class="portal-resource__text"><strong>下载启动器</strong><small>最新版本 v0.2.7</small></span>
        </a>

        <a class="portal-resource" :href="gettingStarted">
          <span class="portal-resource__icon"><img :src="iconLaunch" alt="" width="22" height="22" loading="lazy" /></span>
          <span class="portal-resource__text"><strong>快速开始</strong><small>三分钟完成首次启动</small></span>
        </a>

        <a class="portal-resource" :href="faq">
          <span class="portal-resource__icon"><img :src="iconAccount" alt="" width="22" height="22" loading="lazy" /></span>
          <span class="portal-resource__text"><strong>常见问题</strong><small>启动 / Java / 下载排查</small></span>
        </a>

        <a class="portal-resource" :href="architecture">
          <span class="portal-resource__icon"><img :src="iconCross" alt="" width="22" height="22" loading="lazy" /></span>
          <span class="portal-resource__text"><strong>项目架构</strong><small>Core 模块与下载流水线</small></span>
        </a>

        <a class="portal-resource" :href="toolsJsonDoc">
          <span class="portal-resource__icon"><img :src="iconVersion" alt="" width="22" height="22" loading="lazy" /></span>
          <span class="portal-resource__text"><strong>tools.json</strong><small>机器可读的文档索引</small></span>
        </a>

        <a
          class="portal-resource"
          href="https://github.com/Aovogonnagotodie/Aovogonnagotodie.github.io"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span class="portal-resource__icon portal-resource__icon--code">&lt;/&gt;</span>
          <span class="portal-resource__text"><strong>本站源码</strong><small>GitHub · VitePress</small></span>
        </a>
      </div>
    </section>

    <section id="about" class="portal-section portal-about">
      <div class="portal-about__main">
        <span class="portal-eyebrow">ABOUT</span>
        <h2>一个入口，持续生长的项目集合。</h2>
        <p>
          本站由 VitePress 构建并托管在 GitHub Pages。AovoCL 文档作为独立子站，
          保留原有的导航、搜索、深色模式与 tools.json 索引；门户只负责把入口整理清楚。
        </p>
        <div class="portal-about__links">
          <a
            class="portal-textlink"
            href="https://github.com/Aovogonnagotodie/Aovogonnagotodie.github.io"
            target="_blank"
            rel="noopener noreferrer"
          >查看本站源码<span aria-hidden="true">→</span></a>
          <a class="portal-textlink" :href="docsHome">进入 AovoCL 文档<span aria-hidden="true">→</span></a>
        </div>
      </div>
      <div class="portal-sitemap">
        <div>
          <h3>项目</h3>
          <a :href="docsHome">AovoCL 文档</a>
          <a href="https://github.com/Aovogonnagotodie/Aovow" target="_blank" rel="noopener noreferrer">Aovow Workstation</a>
          <a href="https://github.com/Aovogonnagotodie/IMRS" target="_blank" rel="noopener noreferrer">IMRS</a>
        </div>
        <div>
          <h3>AovoCL 文档</h3>
          <a :href="download">下载启动器</a>
          <a :href="gettingStarted">快速开始</a>
          <a :href="faq">常见问题</a>
          <a :href="architecture">项目架构</a>
        </div>
        <div>
          <h3>资源</h3>
          <a :href="toolsJson">tools.json</a>
          <a href="https://github.com/Aovogonnagotodie" target="_blank" rel="noopener noreferrer">GitHub 主页</a>
          <a
            href="https://github.com/Aovogonnagotodie/Aovogonnagotodie.github.io"
            target="_blank"
            rel="noopener noreferrer"
          >本站源码</a>
        </div>
      </div>
    </section>
  </div>
</template>