import { resolve } from 'node:path'

/**
 * -components/ folders under src/routes/ hold components: .tsx modules, assets
 * and index.ts barrels. Every other .ts module (api clients, schemas, hooks,
 * utils, constants, types) belongs in the route's -helpers/ folder.
 *
 * @type {import('eslint').Rule.RuleModule}
 */
export const noTsInRouteComponentsRule = {
  meta: {
    type: 'problem',
    docs: {
      description:
        'Disallow non-component .ts modules inside route -components/ folders',
    },
    schema: [],
    messages: {
      noTsInRouteComponents:
        'Move non-component .ts modules into the -helpers/ folder of their route.',
    },
  },
  create(context) {
    const filename = resolve(context.filename).replaceAll('\\', '/')
    const isHelperInComponents =
      filename.includes('/src/routes/') &&
      filename.includes('/-components/') &&
      filename.endsWith('.ts') &&
      !filename.endsWith('.d.ts') &&
      filename.slice(filename.lastIndexOf('/') + 1) !== 'index.ts'
    return {
      Program(node) {
        if (isHelperInComponents) {
          context.report({ node, messageId: 'noTsInRouteComponents' })
        }
      },
    }
  },
}
