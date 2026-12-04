<template>
  <v-textarea
    :model-value="value"
    readonly
    variant="outlined"
    aria-label="回文"
    auto-grow
    counter/>
</template>

<script>
export default {
  props: {
    value: {
      type: String,
      required: true
    }
  }
}
</script>
