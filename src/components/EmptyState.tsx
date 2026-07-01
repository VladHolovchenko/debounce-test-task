export interface EmptyStateProps {
  query: string
}

export function EmptyState({ query }: EmptyStateProps) {
  return (
    <p role="status" className="text-sm text-muted-foreground">
      No users match &quot;{query}&quot;
    </p>
  )
}
