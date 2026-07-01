import { useDebounce } from 'use-debounce'

import { Input } from '@/components/ui/input'

function App() {
  // Module-resolution proof for use-debounce (SETUP-03 / SC-4).
  // Wired to defaultValue only — Phase 3 connects this to real state.
  const [debounced] = useDebounce('', 300)

  return (
    <div className="min-h-screen flex flex-col items-center bg-background text-foreground">
      <div className="max-w-md w-full mx-auto px-4 py-16">
        <Input
          defaultValue={debounced}
          placeholder="Search users…"
        />
      </div>
    </div>
  )
}

export default App
