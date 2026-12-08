import { resolve } from 'node:path'
import { defineRule } from '@oxlint/plugins'

const SPEC_FILE = /\.(spec|test)\.[cm]?[jt]sx?$/

/**
 * Specs under src/routes/ live in a -tests/ folder colocated with the route
 * they serve. Dash-prefixed folders are excluded from TanStack file-based
 * route generation, so this also keeps tests out of the generated route tree.
 */
export const requireRouteTestLocation = defineRule({
  create(context) {
    const filename = resolve(context.filename).replaceAll('\\', '/')
    const isRouteSpec =
      filename.includes('/src/routes/') &&
      !filename.includes('/-tests/') &&
      SPEC_FILE.test(filename.slice(filename.lastIndexOf('/') + 1))
    return {
      Program(node) {
        if (isRouteSpec) {
          context.report({
            node,
            message:
              'Put route specs in a -tests/ folder colocated with their route.',
          })
        }
      },
    }
  },
})
