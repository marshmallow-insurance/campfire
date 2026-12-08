import { resolve } from 'node:path'

const SPEC_FILE = /\.(spec|test)\.[cm]?[jt]sx?$/

/**
 * Specs under src/routes/ live in a -tests/ folder colocated with the route
 * they serve. Dash-prefixed folders are excluded from TanStack file-based
 * route generation, so this also keeps tests out of the generated route tree.
 *
 * @type {import('eslint').Rule.RuleModule}
 */
export const requireRouteTestLocationRule = {
  meta: {
    type: 'problem',
    docs: {
      description:
        'Require route specs under src/routes/ to live in a -tests/ folder',
    },
    schema: [],
    messages: {
      requireRouteTestLocation:
        'Put route specs in a -tests/ folder colocated with their route.',
    },
  },
  create(context) {
    const filename = resolve(context.filename).replaceAll('\\', '/')
    const isRouteSpec =
      filename.includes('/src/routes/') &&
      !filename.includes('/-tests/') &&
      SPEC_FILE.test(filename.slice(filename.lastIndexOf('/') + 1))
    return {
      Program(node) {
        if (isRouteSpec) {
          context.report({ node, messageId: 'requireRouteTestLocation' })
        }
      },
    }
  },
}
