export interface ResultCountProps {
  total: number
  matches: number
  query: string
}

export function ResultCount({ total, matches, query }: ResultCountProps) {
  return (
    <p aria-live="polite" className="text-sm text-muted-foreground mb-2">
      {query.trim() === '' ? `${total} users` : `${matches} users match`}
    </p>
  )
}
