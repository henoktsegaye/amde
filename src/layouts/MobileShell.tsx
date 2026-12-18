import { SessionIndicator } from '../day/store'
import { useState } from 'react'
import { Menu } from 'lucide-react'
import { FloatingButton, MobileControls } from '../components/MobileControls'
import { Outlet } from 'react-router-dom'
import { BottomNav } from '../components/BottomNav'

export function MobileShell() {
  const [collapsed, setCollapsed] = useState(() => {
    try { return localStorage.getItem('amde_nav_hidden') === 'true' } catch { return false }
  })
  function toggleNav() {
    setCollapsed(!collapsed)
    try { localStorage.setItem('amde_nav_hidden', String(!collapsed)) } catch { /* Session only. */ }
  }
  return (
    <div className="study-desk" style={{
      width: '100%',
      maxWidth: 480,
      height: '100dvh',
      margin: '0 auto',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      position: 'relative',
    }}>
      <SessionIndicator />
      <div className="mobile-content">
        <MobileControls collapsed={collapsed}>
          <Outlet />
          {collapsed && (
            <FloatingButton control="nav" type="button" aria-label="Show navigation" onClick={toggleNav}>
              <Menu size={22} aria-hidden="true" />
            </FloatingButton>
          )}
        </MobileControls>
      </div>
      {!collapsed && <BottomNav collapse={toggleNav} />}
    </div>
  )
}
