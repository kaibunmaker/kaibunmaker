import type { ModuleOptions as PwaModuleOptions } from '@vite-pwa/nuxt'
import type { NuxtConfig } from 'nuxt/config'
import { defineNuxtConfig } from 'nuxt/config'
import { existsSync, readFileSync } from 'node:fs'
import defaults from './config.sample.json'
import messages from './lang/ja.json'

const configPath = new URL('./config.json', import.meta.url)
const config = existsSync(configPath)
  ? { ...defaults, ...JSON.parse(readFileSync(configPath, 'utf8')) }
  : {
      BASE_DIR: process.env['BASE_DIR'] || defaults.BASE_DIR,
      TWITTER_ID: process.env['TWITTER_ID'] || defaults.TWITTER_ID,
      OG_IMAGE_PATH: process.env['OG_IMAGE_PATH'] || defaults.OG_IMAGE_PATH,
      ORIGIN: process.env['ORIGIN'] || defaults.ORIGIN
    }

const siteUrl = new URL(config.BASE_DIR, config.ORIGIN)
if (!siteUrl.pathname.endsWith('/')) {
  siteUrl.pathname += '/'
}

const isDeployPreview = process.env['CONTEXT'] === 'deploy-preview'

const nuxtConfig = {
  compatibilityDate: '2024-04-03',
  app: {
    baseURL: siteUrl.pathname,
    head: {
      htmlAttrs: { lang: 'ja' },
      title: messages.APP_NAME,
      meta: [
        { name: 'description', content: messages.APP_DESCRIPTION },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: messages.APP_NAME },
        { property: 'og:description', content: messages.APP_DESCRIPTION },
        { property: 'og:url', content: siteUrl.href },
        { property: 'og:image', content: new URL(config.OG_IMAGE_PATH, siteUrl).href },
        { property: 'og:image:width', content: '256' },
        { property: 'og:image:height', content: '256' },
        { name: 'twitter:card', content: 'summary' },
        { name: 'twitter:site', content: `@${config.TWITTER_ID}` },
        { name: 'author', content: config.TWITTER_ID }
      ],
      link: [
        { rel: 'canonical', href: siteUrl.href },
        { rel: 'icon', type: 'image/x-icon', href: `${siteUrl.pathname}favicon.ico` },
        { rel: 'icon', type: 'image/png', href: `${siteUrl.pathname}favicon-256x256.png`, sizes: '256x256' },
        { rel: 'icon', type: 'image/png', href: `${siteUrl.pathname}android-chrome-192x192.png`, sizes: '192x192' },
        { rel: 'apple-touch-icon', href: `${siteUrl.pathname}apple-touch-icon-180x180.png`, sizes: '180x180' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css?family=Roboto:300,400,500,700|Noto+Sans+JP|Noto+Serif+JP' },
        { rel: 'stylesheet', href: 'https://use.fontawesome.com/releases/v5.0.13/css/all.css' }
      ]
    }
  },
  runtimeConfig: {
    public: {
      siteUrl: siteUrl.href
    }
  },
  css: ['vuetify/styles'],
  build: {
    transpile: ['vuetify']
  },
  modules: ['@vite-pwa/nuxt'],
  nitro: {
    // Serve the replacement worker at the same URL as the old preview worker.
    publicAssets: isDeployPreview ? [{ dir: 'deploy-preview' }] : []
  },
  pwa: {
    disable: isDeployPreview,
    base: siteUrl.pathname,
    scope: siteUrl.pathname,
    client: { registerPlugin: true },
    manifest: {
      name: messages.APP_NAME,
      short_name: messages.APP_NAME,
      description: messages.APP_DESCRIPTION,
      lang: 'ja',
      start_url: siteUrl.pathname,
      display: 'standalone',
      theme_color: '#fafafa',
      background_color: '#fafafa',
      icons: [
        { src: 'android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
        { src: 'icon.png', sizes: '512x512', type: 'image/png' }
      ]
    }
  }
} satisfies NuxtConfig & { pwa: Partial<PwaModuleOptions> }

export default defineNuxtConfig(nuxtConfig)
