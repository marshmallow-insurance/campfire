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
      rules: { 'campfire/no-ts-in-route-components': 'error' },
    },
    { filename },
  ).length
}

describe('no-ts-in-route-components', () => {
  it('flags a .ts module directly inside -components', () => {
    expect(
      lintFile('/repo/src/routes/home/$policyNumber/-components/api.ts'),
    ).toBe(1)
  })

  it('flags a .ts module nested inside a -components group', () => {
    expect(
      lintFile('/repo/src/routes/login/-components/EmailForm/data.ts'),
    ).toBe(1)
  })

  it('allows an index.ts barrel', () => {
    expect(
      lintFile('/repo/src/routes/login/-components/EmailForm/index.ts'),
    ).toBe(0)
  })

  it('allows .tsx components and non-script assets', () => {
    expect(
      lintFile('/repo/src/routes/login/-components/EmailForm/index.tsx'),
    ).toBe(0)
    expect(lintFile('/repo/src/routes/login/-components/assets/logo.svg')).toBe(
      0,
    )
  })

  it('allows declaration files', () => {
    expect(lintFile('/repo/src/routes/login/-components/env.d.ts')).toBe(0)
  })

  it('allows .ts modules in -helpers', () => {
    expect(
      lintFile('/repo/src/routes/home/$policyNumber/-helpers/api.ts'),
    ).toBe(0)
  })

  it('ignores -components outside src/routes', () => {
    expect(lintFile('/repo/src/components/Tabs/index.ts')).toBe(0)
  })

  it('normalises windows separators', () => {
    expect(
      lintFile('\\repo\\src\\routes\\login\\-components\\EmailForm\\data.ts'),
    ).toBe(1)
  })
})
