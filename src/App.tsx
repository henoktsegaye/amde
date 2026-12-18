import { lazy, Suspense } from 'react'
import { Navigate, Routes, Route, useLocation } from 'react-router-dom'
import { AppShell } from './layouts/AppShell'
import { HomePage } from './pages/HomePage'
import { LessonPage } from './pages/LessonPage'
import { QuizPage } from './pages/QuizPage'
import { LabsPage } from './pages/LabsPage'
import { PathsPage } from './pages/PathsPage'
import { ProgressPage } from './pages/ProgressPage'
import { ReviewPage } from './pages/ReviewPage'
import { SettingsPage } from './pages/SettingsPage'
import { AccountPage } from './pages/AccountPage'

import { movedPocockLesson } from './data/agentSkills'

const MyDayPage = lazy(() => import('./day/MyDayPage'))
const SubjectPage = lazy(() => import('./pages/SubjectPage'))

function App() {
  const { pathname, search, hash } = useLocation()
  const moved = movedPocockLesson(pathname)
  if (moved) return <Navigate replace to={{ pathname: moved, search, hash }} />

  const oldSecurityTopic = pathname === '/backend-engineering'
    && new URLSearchParams(search).get('topic') === 'security'
  if (oldSecurityTopic || pathname.startsWith('/backend-engineering/security/')) {
    return <Navigate replace to={{ pathname: pathname.replace('/backend-engineering', '/web-security'), search, hash }} />
  }

  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/:subjectId" element={
          <Suspense fallback={<p role="status" style={{ padding: 24 }}>Loading path…</p>}>
            <SubjectPage />
          </Suspense>
        } />
        <Route path="/:subjectId/:nodeId/:sectionId/:lessonId" element={<LessonPage />} />
        <Route path="/:subjectId/:nodeId/:sectionId/quiz" element={<QuizPage />} />
        <Route path="/labs/:labId?" element={<LabsPage />} />
        <Route path="/my-day/:section?" element={
          <Suspense fallback={<p role="status">Loading My Day…</p>}><MyDayPage /></Suspense>
        } />
        <Route path="/paths" element={<PathsPage />} />
        <Route path="/progress" element={<ProgressPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/account" element={<AccountPage />} />
        <Route path="/auth/callback" element={<AccountPage callback />} />
        <Route path="/review" element={<ReviewPage />} />
      </Route>
    </Routes>
  )
}

export default App
