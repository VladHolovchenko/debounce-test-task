import { useEffect, useMemo, useState } from 'react'

import { useDebounce } from 'use-debounce'
import { X } from 'lucide-react'

import { Input } from '@/components/ui/input'
import { ResultCount } from '@/components/ResultCount'
import { UserList } from '@/components/UserList'
import { EmptyState } from '@/components/EmptyState'
import { fetchUsers } from '@/lib/api'
import { filterUsers } from '@/lib/filterUsers'
import type { User } from '@/types/user'

function App() {
  const [users, setUsers] = useState<User[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const [debouncedQuery] = useDebounce(query, 300)

  const filteredUsers = useMemo(() => filterUsers(users, debouncedQuery), [users, debouncedQuery])

  useEffect(() => {
    fetchUsers()
      .then((data) => {
        setUsers(data)
        setIsLoading(false)
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'Failed to load users')
        setIsLoading(false)
      })
  }, [])

  return (
    <div className="min-h-screen flex flex-col items-center bg-background text-foreground">
      <div className="max-w-md w-full mx-auto px-4 py-16">
        <div className="relative">
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search users…"
            className="pr-9"
          />
          {query.length > 0 && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <div className="mt-4">
          {isLoading ? (
            <p role="status" aria-live="polite" className="text-muted-foreground">
              Loading users…
            </p>
          ) : error !== null ? (
            <p role="alert" className="text-destructive">
              {error}
            </p>
          ) : (
            <>
              <ResultCount total={users.length} matches={filteredUsers.length} query={debouncedQuery} />
              {filteredUsers.length === 0 && debouncedQuery.trim() !== '' ? (
                <EmptyState query={debouncedQuery} />
              ) : (
                <UserList users={filteredUsers} query={debouncedQuery} />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
