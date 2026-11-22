import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppShell } from './layouts/AppShell'
import { HomePage } from './pages/HomePage'
import { LessonPage } from './pages/LessonPage'
import { QuizPage } from './pages/QuizPage'
import { PathsPage } from './pages/PathsPage'
import { ProgressPage } from './pages/ProgressPage'
import { ReviewPage } from './pages/ReviewPage'
import { AccountPage } from './pages/AccountPage'

const SubjectPage = lazy(() => import('./pages/SubjectPage'))

function App() {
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
        <Route path="/paths" element={<PathsPage />} />
        <Route path="/progress" element={<ProgressPage />} />
        <Route path="/account" element={<AccountPage />} />
        <Route path="/auth/callback" element={<AccountPage callback />} />
        <Route path="/review" element={<ReviewPage />} />
      </Route>
    </Routes>
  )
}

export default App
