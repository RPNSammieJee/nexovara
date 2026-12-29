const TOKEN_KEY = 'nexovara.token'
const BASE_URL: string = import.meta.env.VITE_API_URL ?? 'http://127.0.0.1:8000'

export class ApiError extends Error {
  status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

export function getToken(): string | null {
  try {
    return window.localStorage.getItem(TOKEN_KEY)
  } catch {
    return null
  }
}

export function setToken(token: string) {
  try {
    window.localStorage.setItem(TOKEN_KEY, token)
  } catch {
    // Storage blocked: the session lasts until the page is closed.
  }
}

export function clearToken() {
  try {
    window.localStorage.removeItem(TOKEN_KEY)
  } catch {
    // Nothing to clear.
  }
}

let onUnauthorized: (() => void) | null = null

export function setUnauthorizedHandler(handler: (() => void) | null) {
  onUnauthorized = handler
}

/** The API sends UTC times without a "Z". Without it the browser assumes local time. */
export function normalizeApiDate(iso: string): string {
  return /(Z|[+-]\d{2}:?\d{2})$/.test(iso) ? iso : `${iso}Z`
}

interface RequestOptions {
  method?: string
  json?: unknown
  form?: Record<string, string>
  /** Raw body such as FormData for file uploads. */
  body?: BodyInit
  /** Send the login token. Set false for register and login. */
  auth?: boolean
}

async function readDetail(response: Response): Promise<string> {
  try {
    const body: unknown = await response.json()
    const detail = (body as { detail?: unknown }).detail
    if (typeof detail === 'string') return detail
    if (Array.isArray(detail)) {
      const first = detail[0] as { loc?: unknown[]; msg?: string } | undefined
      const field = first?.loc?.slice(1).join('.')
      return first?.msg
        ? `Invalid input${field ? ` (${field})` : ''}: ${first.msg}`
        : 'Please check the information you entered.'
    }
  } catch {
    // Not JSON.
  }
  return 'Something went wrong. Please try again.'
}

export async function apiFetch<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = 'GET', json, form, body: rawBody, auth = true } = options
  const headers: Record<string, string> = {}
  let body: BodyInit | undefined

  if (rawBody !== undefined) {
    body = rawBody // FormData: the browser sets the multipart header itself
  } else if (json !== undefined) {
    headers['Content-Type'] = 'application/json'
    body = JSON.stringify(json)
  } else if (form) {
    body = new URLSearchParams(form)
  }

  if (auth) {
    const token = getToken()
    if (token) headers.Authorization = `Bearer ${token}`
  }

  let response: Response
  try {
    response = await fetch(`${BASE_URL}${path}`, { method, headers, body })
  } catch {
    throw new ApiError(0, 'Cannot reach the server. Is the backend running?')
  }

  if (response.status === 401 && auth) {
    clearToken()
    onUnauthorized?.()
  }
  if (!response.ok) throw new ApiError(response.status, await readDetail(response))
  if (response.status === 204) return undefined as T
  return (await response.json()) as T
}