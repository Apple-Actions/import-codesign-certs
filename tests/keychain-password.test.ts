import {afterEach, describe, expect, it, vi} from 'vitest'
import {generateKeychainPassword} from '../src/keychain-password'

describe('generateKeychainPassword', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('does not depend on Math.random', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0)
    const first = generateKeychainPassword()
    const second = generateKeychainPassword()
    expect(first).not.toBe(second)
    expect(first.length).toBeGreaterThanOrEqual(32)
  })

  it('only uses characters that are safe to pass as an argument', () => {
    expect(generateKeychainPassword()).toMatch(/^[A-Za-z0-9_-]{32,}$/)
  })
})
