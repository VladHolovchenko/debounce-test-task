export interface HighlightedTextProps {
  text: string
  query: string
}

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export function HighlightedText({ text, query }: HighlightedTextProps) {
  if (query.trim() === '') {
    return <>{text}</>
  }

  const escaped = escapeRegex(query.trim())
  const regex = new RegExp(`(${escaped})`, 'gi')
  const parts = text.split(regex)

  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 0 ? (
          <span key={i}>{part}</span>
        ) : (
          <mark key={i}>{part}</mark>
        )
      )}
    </>
  )
}
