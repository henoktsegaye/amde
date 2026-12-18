import { Outlet, useMatch } from 'react-router-dom'
import { DayProvider } from '../day/store'
import { useAuthUser } from '../context/AuthContext'
import { useBreakpoint } from '../hooks/useBreakpoint'
import { DesktopShell } from './DesktopShell'
import { MobileShell } from './MobileShell'

export function AppShell() {
  const myDay = useMatch('/my-day/*')
  const bp = useBreakpoint()
  const userId = useAuthUser()?.id ?? 'guest'
  return (
    <DayProvider key={userId} userId={userId}>
      {myDay ? <Outlet /> : bp === 'desktop' ? <DesktopShell /> : <MobileShell />}
    </DayProvider>
  )
}
