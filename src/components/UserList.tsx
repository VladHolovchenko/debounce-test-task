import type { User } from '@/types/user'
import { HighlightedText } from '@/components/HighlightedText'

export interface UserListProps {
  users: User[]
  query: string
}

export function UserList({ users, query }: UserListProps) {
  return (
    <ul className="space-y-3">
      {users.map((user) => (
        <li key={user.id} className="rounded-md border border-border bg-card px-4 py-3">
          <p className="font-semibold text-foreground">
            <HighlightedText text={user.name} query={query} />
          </p>
          <p className="text-sm text-muted-foreground">
            <>@<HighlightedText text={user.username} query={query} /></>
          </p>
          <p className="text-sm text-muted-foreground">
            <HighlightedText text={user.email} query={query} />
          </p>
        </li>
      ))}
    </ul>
  )
}
