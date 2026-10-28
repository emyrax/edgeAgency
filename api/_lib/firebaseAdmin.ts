import {
  cert,
  getApps,
  initializeApp,
  type App,
  type ServiceAccount,
} from 'firebase-admin/app'
import { getFirestore, type Firestore } from 'firebase-admin/firestore'

const DEFAULT_SERVICE_ACCOUNT_ENV = 'FIREBASE_SERVICE_ACCOUNT'

type ServiceAccountJson = {
  project_id?: string
  projectId?: string
  client_email?: string
  clientEmail?: string
  private_key?: string
  privateKey?: string
}

function stripWrappingQuotes(value: string): string {
  if (value.length < 2) return value
  const first = value[0]
  const last = value[value.length - 1]
  return (first === '"' && last === '"') || (first === "'" && last === "'")
    ? value.slice(1, -1).trim()
    : value
}

function parseServiceAccount(raw: string, envName: string): ServiceAccount {
  const trimmed = stripWrappingQuotes(raw.trim())
  if (!trimmed) throw new Error(`${envName} is empty.`)

  let parsed: unknown
  try {
    parsed = JSON.parse(trimmed)
  } catch {
    throw new Error(`${envName} is not valid JSON.`)
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error(`${envName} must contain a JSON object.`)
  }

  const sa = parsed as ServiceAccountJson
  const projectId = typeof sa.project_id === 'string' ? sa.project_id : sa.projectId
  const clientEmail = typeof sa.client_email === 'string' ? sa.client_email : sa.clientEmail
  const privateKey = typeof sa.private_key === 'string' ? sa.private_key : sa.privateKey

  if (!projectId) throw new Error(`${envName} is missing project_id.`)
  if (!clientEmail?.trim()) throw new Error(`${envName} is missing client_email.`)
  if (!privateKey?.trim()) throw new Error(`${envName} is missing private_key.`)

  const normalizedPrivateKey = privateKey.replace(/\\n/g, '\n').trim()
  if (!/BEGIN (?:RSA )?PRIVATE KEY/.test(normalizedPrivateKey)) {
    throw new Error(`${envName} private_key is not a PEM private key.`)
  }

  return {
    projectId,
    clientEmail,
    privateKey: normalizedPrivateKey,
  }
}

function readServiceAccount(envName: string): ServiceAccount {
  const raw = process.env[envName]?.trim()
  if (raw) return parseServiceAccount(raw, envName)

  const base64EnvName = `${envName}_BASE64`
  const encoded = process.env[base64EnvName]?.trim()
  if (encoded) {
    try {
      return parseServiceAccount(Buffer.from(encoded, 'base64').toString('utf8'), envName)
    } catch (error) {
      if (error instanceof Error && error.message.startsWith(envName)) {
        throw new Error(`${base64EnvName} could not be decoded: ${error.message}`)
      }
      throw error
    }
  }

  throw new Error(`${envName} is not set on the server.`)
}

function appNameFor(envName: string): string {
  return `admin-${envName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
}

export function describeError(error: unknown): string {
  if (error instanceof Error) return error.message.slice(0, 400)
  return String(error).slice(0, 400)
}

export function getAdminApp(
  context: string,
  envName = DEFAULT_SERVICE_ACCOUNT_ENV,
): App {
  try {
    const appName = appNameFor(envName)
    const existing = getApps().find((app) => app.name === appName)
    if (existing) return existing

    const sa = readServiceAccount(envName)
    return initializeApp(
      { credential: cert(sa), projectId: sa.projectId },
      appName,
    )
  } catch (error) {
    console.error(`[firebase-admin:${context}] initialization failed: ${describeError(error)}`)
    throw error
  }
}

export function getDb(
  context: string,
  envName = DEFAULT_SERVICE_ACCOUNT_ENV,
): Firestore {
  return getFirestore(getAdminApp(context, envName))
}
