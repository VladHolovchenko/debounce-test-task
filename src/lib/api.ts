import type { User } from '@/types/user'

export const USERS_ENDPOINT = 'https://jsonplaceholder.typicode.com/users'

export async function fetchUsers(): Promise<User[]> {
  const response = await fetch(USERS_ENDPOINT)
  if (!response.ok) {
    throw new Error(`Failed to load users (${response.status})`)
  }
  return (await response.json()) as User[]
}
