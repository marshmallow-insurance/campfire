import { definePlugin } from '@oxlint/plugins'
import { noColorProp } from './oxlint-rules/no-color-prop.js'
import { noThemeColors } from './oxlint-rules/no-theme-colors.js'

/**
 * Opt-in oxlint plugin with campfire's design system migration rules. Not part
 * of the shared configs; register it in your app's `oxlint.config.ts` and
 * reference the rules as `campfire/<rule>`:
 *
 * ```ts
 * jsPlugins: [
 *   { name: 'campfire', specifier: '@mrshmllw/campfire/configs/oxlint-plugin' },
 * ],
 * rules: {
 *   'campfire/no-color-prop': 'warn',
 *   'campfire/no-theme-colors': 'warn',
 * },
 * ```
 *
 * - `no-color-prop` — legacy colour names (with autofix) in favour of colour tokens
 * - `no-theme-colors` — `theme.colors` access in favour of the new theme
 */
export default definePlugin({
  meta: { name: 'campfire' },
  rules: {
    'no-color-prop': noColorProp,
    'no-theme-colors': noThemeColors,
  },
})
