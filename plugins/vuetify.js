import { createVuetify } from 'vuetify'
import { VApp, VBtn, VCheckbox, VContainer, VFooter, VMain, VTextarea, VTextField } from 'vuetify/components'

export default defineNuxtPlugin(({ vueApp }) => {
  vueApp.use(createVuetify({
    components: { VApp, VBtn, VCheckbox, VContainer, VFooter, VMain, VTextarea, VTextField },
    theme: { defaultTheme: 'light' }
  }))
})
