import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { Header } from './Header'

/** Context handed to child routes so they can collapse/expand the sidebar. */
export interface LayoutContext {
  setSidebarCollapsed: (collapsed: boolean) => void
}

export function AppLayout() {
  // When collapsed, the top bar spans full width (logo in the top-left corner)
  // and the icon-only sidebar rail starts below it. Child routes (e.g. the
  // Question Creation screen) drive this via the Outlet context.
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const ctx: LayoutContext = { setSidebarCollapsed }

  if (sidebarCollapsed) {
    return (
      <div className="flex h-screen flex-col overflow-hidden bg-white">
        <Header showLogo />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar collapsed />
          <main className="flex-1 overflow-y-auto bg-gray-50/40 scrollbar-thin">
            <Outlet context={ctx} />
          </main>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-screen overflow-hidden bg-white">
      <Sidebar collapsed={false} />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto bg-gray-50/40 scrollbar-thin">
          <Outlet context={ctx} />
        </main>
      </div>
    </div>
  )
}
