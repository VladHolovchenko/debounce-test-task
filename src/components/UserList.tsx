import type { User } from '@/types/user'

export interface UserListProps {
  users: User[]
}

export function UserList({ users }: UserListProps) {
  return (
    <ul className="space-y-3">
      {users.map((user) => (
        <li key={user.id} className="rounded-md border border-border bg-card px-4 py-3">
          <p className="font-semibold text-foreground">{user.name}</p>
          <p className="text-sm text-muted-foreground">@{user.username}</p>
          <p className="text-sm text-muted-foreground">{user.email}</p>
        </li>
      ))}
    </ul>
  )
}
