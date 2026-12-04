<template>
  <v-text-field
    v-model="text"
    :label="$t('INPUT')"
    variant="solo"
    autofocus />
</template>

<script setup>
const text = defineModel({ type: String, required: true })
</script>
