<template>
  <v-footer
    color="grey-darken-4"
    class="app-footer justify-center text-grey-lighten-5">
    <div>
      <i18n-t
        tag="span"
        keypath="FOOTER_CREATOR"
        scope="global">
        <template #creator>
          <a
            :href="$t('FOOTER_CREATOR_URL')"
            target="_blank"
            rel="noopener noreferrer">{{ $t('FOOTER_CREATOR_LABEL') }}</a>
        </template>
      </i18n-t>
      <span class="mx-1">-</span>
      <i18n-t
        tag="span"
        keypath="FOOTER_HOSTING_SITE"
        scope="global">
        <template #site>
          <a
            :href="$t('FOOTER_HOSTING_SITE_URL')"
            target="_blank"
            rel="noopener noreferrer">{{ $t('FOOTER_HOSTING_SITE_LABEL') }}</a>
        </template>
      </i18n-t>
    </div>
  </v-footer>
</template>

<style lang="scss" scoped>
.app-footer {
  flex: none;
  min-height: 36px;
  padding: 0 16px;
  font-size: 14px;

  a {
    color: inherit;
    text-decoration: inherit;
  }
}
</style>
