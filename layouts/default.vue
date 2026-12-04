<template>
  <v-app id="app">
    <v-main>
      <v-container class="text-center">
        <slot />
      </v-container>
    </v-main>
    <AppFooter />
  </v-app>
</template>

<style lang="scss">
#app {
  background-color: #fafafa;
  color: #212121;
  font-family: Roboto, "Noto Sans JP", sans-serif;
}
</style>
