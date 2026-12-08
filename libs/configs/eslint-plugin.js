import { noColorPropRule } from './eslint-rules/no-color-prop/no-color-prop.js'
import { noTsInRouteComponentsRule } from './eslint-rules/no-ts-in-route-components/no-ts-in-route-components.js'
import { noThemeColorsRule } from './eslint-rules/no-theme-colors/no-theme-colors.js'
import { requireRouteTestLocationRule } from './eslint-rules/require-route-test-location/require-route-test-location.js'

/** @type {import('eslint').ESLint.Plugin} */
const campfirePlugin = {
  meta: { name: 'campfire' },
  rules: {
    'no-color-prop': noColorPropRule,
    'no-theme-colors': noThemeColorsRule,
    'no-ts-in-route-components': noTsInRouteComponentsRule,
    'require-route-test-location': requireRouteTestLocationRule,
  },
}

export default campfirePlugin
