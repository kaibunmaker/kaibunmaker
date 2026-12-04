<template>
  <v-app id="app">
    <v-main>
      <v-container class="app-container text-center">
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

// Match the form width and gutters before the Vuetify upgrade.
.app-container {
  max-width: none;
}

@media (min-width: 960px) {
  .app-container {
    max-width: 900px;
    padding: 24px;
  }
}

@media (min-width: 1264px) {
  .app-container {
    max-width: 1185px;
  }
}

@media (min-width: 1904px) {
  .app-container {
    max-width: 1785px;
  }
}
</style>
