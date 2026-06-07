import { NavLink } from 'react-router-dom'
import { LayoutDashboard, SquarePen, ClipboardList } from 'lucide-react'
import clsx from 'clsx'

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/tests/new', label: 'Test Creation', icon: SquarePen },
  { to: '/tracking', label: 'Test Tracking', icon: ClipboardList },
]

interface SidebarProps {
  /** Icon-only rail (logo lives in the full-width top bar) when true. */
  collapsed: boolean
}

export function Sidebar({ collapsed }: SidebarProps) {
  return (
    <aside
      className={clsx(
        'hidden shrink-0 border-r border-line bg-white transition-[width] duration-200 md:flex md:flex-col',
        collapsed ? 'w-16' : 'w-60',
      )}
    >
      {/* Logo header — only when expanded. Collapsed, the logo lives in the
          full-width top bar and the rail begins directly with the nav icons. */}
      {!collapsed && (
        <div className="flex h-20 shrink-0 items-center border-b border-line px-5">
          <img src="/logo-mark.svg" alt="PrepRoute" className="h-9 w-auto select-none" />
        </div>
      )}

      <nav className={clsx('flex flex-col gap-1 py-2', collapsed ? 'px-2' : 'px-3')}>
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            title={collapsed ? label : undefined}
            className={({ isActive }) =>
              clsx(
                'relative flex items-center rounded-lg text-sm font-medium transition',
                collapsed ? 'justify-center px-0 py-2.5' : 'gap-3 px-3 py-2.5',
                isActive
                  ? 'bg-brand-100 text-brand'
                  : 'text-muted hover:bg-gray-50 hover:text-ink',
              )
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <span
                    className={clsx(
                      'absolute top-1/2 h-7 w-1 -translate-y-1/2 rounded-r-full bg-brand',
                      collapsed ? 'left-0' : '-left-3',
                    )}
                  />
                )}
                <Icon className="h-5 w-5 shrink-0" />
                {!collapsed && label}
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
