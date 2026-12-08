import { definePlugin } from '@oxlint/plugins'
import { noTsInRouteComponents } from './oxlint-routes/no-ts-in-route-components.js'
import { requireRouteTestLocation } from './oxlint-routes/require-route-test-location.js'

/**
 * Opt-in oxlint plugin enforcing TanStack Router `src/routes/` folder
 * conventions. Not part of the shared configs; register it in your app's
 * `oxlint.config.ts` and reference the rules as `campfire-routes/<rule>`:
 *
 * ```ts
 * jsPlugins: [
 *   { name: 'campfire-routes', specifier: '@mrshmllw/campfire/configs/oxlint-routes-plugin' },
 * ],
 * rules: {
 *   'campfire-routes/require-route-test-location': 'error',
 *   'campfire-routes/no-ts-in-route-components': 'error',
 * },
 * ```
 *
 * - `require-route-test-location` — route specs live in -tests/ folders
 * - `no-ts-in-route-components` — non-component .ts modules live in -helpers/
 */
export default definePlugin({
  meta: { name: 'campfire-routes' },
  rules: {
    'require-route-test-location': requireRouteTestLocation,
    'no-ts-in-route-components': noTsInRouteComponents,
  },
})
