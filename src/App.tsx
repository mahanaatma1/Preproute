import { Routes, Route, Navigate } from 'react-router-dom'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { AppLayout } from '@/components/layout/AppLayout'
import { LoginPage } from '@/features/auth/LoginPage'
import { DashboardPage } from '@/features/dashboard/DashboardPage'
import { CreateTestPage } from '@/features/test-editor/CreateTestPage'
import { QuestionsPage } from '@/features/questions/QuestionsPage'
import { PreviewPublishPage } from '@/features/preview/PreviewPublishPage'
import { TrackingPage } from '@/features/tracking/TrackingPage'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/tracking" element={<TrackingPage />} />
          <Route path="/tests/new" element={<CreateTestPage />} />
          <Route path="/tests/:id/questions" element={<QuestionsPage />} />
          <Route path="/tests/:id/preview" element={<PreviewPublishPage />} />
        </Route>
      </Route>

      {/* Default: send to the Create Test wizard (prototype entry point). */}
      <Route path="/" element={<Navigate to="/tests/new" replace />} />
      <Route path="*" element={<Navigate to="/tests/new" replace />} />
    </Routes>
  )
}
