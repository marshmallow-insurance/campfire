import { resolve } from 'node:path'
import { defineRule } from '@oxlint/plugins'

/**
 * -components/ folders under src/routes/ hold components: .tsx modules, assets
 * and index.ts barrels. Every other .ts module (api clients, schemas, hooks,
 * utils, constants, types) belongs in the route's -helpers/ folder.
 */
export const noTsInRouteComponents = defineRule({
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
          context.report({
            node,
            message:
              'Move non-component .ts modules into the -helpers/ folder of their route.',
          })
        }
      },
    }
  },
})
