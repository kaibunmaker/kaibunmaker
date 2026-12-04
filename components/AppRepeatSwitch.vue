<template>
  <v-checkbox
    v-model="repeat"
    :label="$t('REPEAT_LAST_CHARACTER')"
    hide-details />
</template>

<script setup>
const repeat = defineModel({ type: Boolean, required: true })
</script>
