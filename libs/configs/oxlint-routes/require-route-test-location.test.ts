import { describe, expect, it } from 'vitest'
import { requireRouteTestLocation } from './require-route-test-location.js'

type Context = Parameters<
  NonNullable<(typeof requireRouteTestLocation)['create']>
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
  requireRouteTestLocation.create!(context).Program?.({} as never)
  return reports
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
    expect(
      lintFile('/repo/src/routes/-tests/getInstalmentsRefundPlan.spec.ts'),
    ).toBe(0)
  })

  it('flags a spec hiding inside -components', () => {
    expect(
      lintFile('/repo/src/routes/login/-components/EmailForm.spec.ts'),
    ).toBe(1)
  })

  it('ignores specs outside src/routes', () => {
    expect(lintFile('/repo/src/features/payment/BillingAddress.spec.tsx')).toBe(
      0,
    )
    expect(lintFile('/repo/src/utils/abTests.spec.tsx')).toBe(0)
  })

  it('ignores non-spec files', () => {
    expect(lintFile('/repo/src/routes/login/index.tsx')).toBe(0)
  })

  it('catches .test and .mjs variants', () => {
    expect(lintFile('/repo/src/routes/login/app.test.tsx')).toBe(1)
    expect(lintFile('/repo/src/routes/login/x.spec.mjs')).toBe(1)
  })

  it('normalises windows separators', () => {
    expect(lintFile('\\repo\\src\\routes\\login\\index.spec.tsx')).toBe(1)
  })
})
