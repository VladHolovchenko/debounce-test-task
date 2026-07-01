import type { User } from '@/types/user'

export function filterUsers(users: User[], query: string): User[] {
  if (query.trim() === '') {
    return users
  }

  const needle = query.trim().toLowerCase()

  return users.filter(
    (user) =>
      user.name.toLowerCase().includes(needle) ||
      user.username.toLowerCase().includes(needle) ||
      user.email.toLowerCase().includes(needle),
  )
}
