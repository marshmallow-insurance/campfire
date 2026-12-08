import { describe, expect, it } from 'vitest'
import { noTsInRouteComponents } from './no-ts-in-route-components.js'

type Context = Parameters<
  NonNullable<(typeof noTsInRouteComponents)['create']>
>[0]

/** Runs the rule against a bare filename and returns how many times it reported. */
function lintFile(filename: string): number {
  let reports = 0
  const context = {
    filename,
    report: () => {
      reports += 1
    },
  } as unknown as Context
  noTsInRouteComponents.create!(context).Program?.({} as never)
  return reports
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
