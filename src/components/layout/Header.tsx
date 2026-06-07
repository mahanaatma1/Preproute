import { useState, useRef, useEffect } from 'react'
import { Bell, ChevronDown, LogOut } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'

interface HeaderProps {
  /** Render the wordmark in the top-left corner (full-width top-bar layout). */
  showLogo?: boolean
}

export function Header({ showLogo = false }: HeaderProps) {
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  const initials = (user?.name ?? 'User')
    .split(' ')
    .map((s) => s[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <header className="flex h-20 items-center justify-between gap-4 border-b border-line bg-white px-6">
      {/* Left: wordmark — only when this is the full-width top bar */}
      {showLogo ? (
        <img src="/logo-mark.svg" alt="PrepRoute" className="h-9 w-auto select-none" />
      ) : (
        <span />
      )}

      {/* Right: notifications + user menu */}
      <div className="flex items-center gap-4">
      <button
        className="relative grid h-10 w-10 place-items-center rounded-full border border-line text-muted hover:bg-gray-50"
        aria-label="Notifications"
      >
        <Bell className="h-5 w-5" />
        <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-green-500" />
      </button>

      <div className="relative" ref={ref}>
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2 hover:bg-gray-50"
        >
          <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-100 text-sm font-bold text-brand">
            {initials}
          </span>
          <span className="hidden text-left sm:block">
            <span className="block text-sm font-semibold text-ink">{user?.name ?? 'User'}</span>
            <span className="block text-xs capitalize text-muted">{user?.role ?? 'admin'}</span>
          </span>
          <ChevronDown className="h-4 w-4 text-muted" />
        </button>

        {open && (
          <div className="absolute right-0 top-full z-20 mt-2 w-44 overflow-hidden rounded-xl border border-line bg-white shadow-card">
            <button
              onClick={logout}
              className="flex w-full items-center gap-2 px-4 py-3 text-sm text-ink hover:bg-gray-50"
            >
              <LogOut className="h-4 w-4" />
              Log out
            </button>
          </div>
        )}
      </div>
      </div>
    </header>
  )
}
