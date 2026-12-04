<template>
  <div class="d-flex flex-column ga-6">
    <AppTitle />
    <div>
      <AppInput v-model="text" />
      <AppRepeatSwitch v-model="repeat" />
    </div>
    <AppOutput :value="palindrome" />
    <AppTweetButton :message="shareMessage" />
  </div>
</template>

<script setup>
import messages from '~/lang/ja.json'
import createFormData from '~/utils/createFormData'
import createPalindrome from '~/utils/createPalindrome'
import createShareMessage from '~/utils/createShareMessage'

const route = useRoute()
const { public: { siteUrl } } = useRuntimeConfig()
const text = ref('')
const repeat = ref(false)

onMounted(() => {
  watch(() => route.query.status, (status) => {
    const form = createFormData(status)
    text.value = form.text
    repeat.value = form.repeat
  }, { immediate: true })
})

const palindrome = computed(() => text.value ? createPalindrome(text.value, repeat.value) : '')
const shareUrl = computed(() => {
  const url = new URL(siteUrl)
  if (palindrome.value) {
    url.search = `?status=${encodeURIComponent(palindrome.value)}`
  }
  return url.href
})
const shareMessage = computed(() => createShareMessage(messages.SHARE_MESSAGE_TEMPLATE, {
  title: palindrome.value || messages.APP_NAME,
  url: shareUrl.value
}))
</script>
