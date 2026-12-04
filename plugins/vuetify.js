import { createVuetify } from 'vuetify'
import { VApp, VBtn, VCheckbox, VContainer, VFooter, VMain, VTextarea, VTextField } from 'vuetify/components'
import { aliases, mdi } from 'vuetify/iconsets/mdi-svg'

export default defineNuxtPlugin(({ vueApp }) => {
  vueApp.use(createVuetify({
    components: { VApp, VBtn, VCheckbox, VContainer, VFooter, VMain, VTextarea, VTextField },
    icons: { defaultSet: 'mdi', aliases, sets: { mdi } },
    theme: { defaultTheme: 'light' }
  }))
})
