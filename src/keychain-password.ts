import {randomBytes} from 'crypto'

export function generateKeychainPassword(): string {
  return randomBytes(24).toString('base64url')
}
