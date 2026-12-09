import { createHmac, timingSafeEqual } from 'node:crypto'

function getSecret() {
  const secret = process.env.UNSUBSCRIBE_SECRET
  if (!secret) throw new Error('UNSUBSCRIBE_SECRET is not configured')
  return secret
}

export function createUnsubscribeToken(id: string, email: string) {
  const payload = Buffer.from(`${id}:${email}`).toString('base64url')
  const signature = createHmac('sha256', getSecret())
    .update(payload)
    .digest('base64url')

  return `${payload}.${signature}`
}

export function verifyUnsubscribeToken(token: string) {
  const [payload, signature] = token.split('.')
  if (!payload || !signature) return null

  const expected = createHmac('sha256', getSecret())
    .update(payload)
    .digest()

  let supplied: Buffer
  try {
    supplied = Buffer.from(signature, 'base64url')
  } catch {
    return null
  }

  if (supplied.length !== expected.length || !timingSafeEqual(supplied, expected)) {
    return null
  }

  try {
    const decoded = Buffer.from(payload, 'base64url').toString()
    const separator = decoded.indexOf(':')
    if (separator < 1) return null

    return {
      id: decoded.slice(0, separator),
      email: decoded.slice(separator + 1),
    }
  } catch {
    return null
  }
}
