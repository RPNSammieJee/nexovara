export interface AuthUser {
  id: number
  email: string
  fullName: string
  /** ISO 8601 timestamp */
  createdAt: string
}