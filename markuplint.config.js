// @ts-check

/** @typedef {import('@markuplint/ml-config').Config} Config */

/**
 * @type {Config}
 * @see https://markuplint.dev/docs/configuration
 */
const config = {
  extends: [
    'markuplint:recommended'
  ],
  parser: {
    '\\.vue$': '@markuplint/vue-parser'
  },
  specs: {
    '\\.vue$': '@markuplint/vue-spec'
  },
  excludeFiles: [
    './.nuxt/**/*',
    './.output/**/*',
    './node_modules/**/*'
  ],
  nodeRules: [
    {
      selector: 'v-text-field',
      rules: {
        'invalid-attr': {
          options: {
            allowAttrs: [{ name: 'autofocus', value: { type: 'Boolean' } }]
          }
        }
      }
    }
  ]
}

module.exports = config
