import { createI18n } from 'vue-i18n'
import ja from '~/lang/ja.json'

export default defineNuxtPlugin(({ vueApp }) => {
  vueApp.use(createI18n({
    legacy: false,
    locale: 'ja',
    messages: { ja }
  }))
})
