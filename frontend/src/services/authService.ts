import type { AuthUser } from '../types/auth'
import { apiFetch, clearToken, normalizeApiDate, setToken } from './apiClient'

interface ApiUser {
  id: number
  email: string
  full_name: string
  created_at: string
}

interface ApiToken {
  access_token: string
  token_type: string
}

const toUser = (u: ApiUser): AuthUser => ({
  id: u.id,
  email: u.email,
  fullName: u.full_name,
  createdAt: normalizeApiDate(u.created_at),
})

export async function getCurrentUser(): Promise<AuthUser> {
  return toUser(await apiFetch<ApiUser>('/auth/me'))
}

export async function registerAccount(
  email: string,
  fullName: string,
  password: string,
): Promise<void> {
  await apiFetch<ApiUser>('/auth/register', {
    method: 'POST',
    json: { email, full_name: fullName, password },
    auth: false,
  })
}

export async function loginWithPassword(email: string, password: string): Promise<AuthUser> {
  // The API follows the OAuth2 standard: the email goes in the "username" field.
  const token = await apiFetch<ApiToken>('/auth/login', {
    method: 'POST',
    form: { username: email, password },
    auth: false,
  })
  setToken(token.access_token)
  try {
    return await getCurrentUser()
  } catch (error) {
    clearToken()
    throw error
  }
}

export function signOut() {
  clearToken()
}