import { Linter } from 'eslint'
import { describe, expect, it } from 'vitest'
import campfirePlugin from '../../eslint-plugin.js'

const linter = new Linter({ cwd: '/repo' })

/** Lints an empty file at `filename` and returns how many times the rule reported. */
function lintFile(filename: string): number {
  return linter.verify(
    '',
    {
      files: ['**/*.*'],
      plugins: { campfire: campfirePlugin },
      rules: { 'campfire/require-route-test-location': 'error' },
    },
    { filename },
  ).length
}

describe('require-route-test-location', () => {
  it('flags a spec sitting next to its route file', () => {
    expect(lintFile('/repo/src/routes/login/index.spec.tsx')).toBe(1)
  })

  it('allows a spec inside a -tests folder', () => {
    expect(lintFile('/repo/src/routes/login/-tests/index.spec.tsx')).toBe(0)
  })

  it('allows a spec inside a nested route dir -tests folder', () => {
    expect(
      lintFile(
        '/repo/src/routes/_car-insurance/driving-licence-check/$id/-tests/index.spec.tsx',
      ),
    ).toBe(0)
  })

  it('allows the cross-route -tests folder at the routes root', () => {
    expect(lintFile('/repo/src/routes/-tests/shared.spec.ts')).toBe(0)
  })

  it('ignores specs outside src/routes', () => {
    expect(lintFile('/repo/src/components/Tabs/index.spec.tsx')).toBe(0)
  })

  it('ignores non-spec files in a route', () => {
    expect(lintFile('/repo/src/routes/login/index.tsx')).toBe(0)
  })

  it('catches .test and .mjs variants', () => {
    expect(lintFile('/repo/src/routes/login/app.test.tsx')).toBe(1)
    expect(lintFile('/repo/src/routes/login/app.spec.mjs')).toBe(1)
  })

  it('normalises windows separators', () => {
    expect(lintFile('\\repo\\src\\routes\\login\\index.spec.tsx')).toBe(1)
  })
})
