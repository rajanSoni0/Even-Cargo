import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import RootLayout from './components/layout/RootLayout.jsx'
import HomePage from './features/home/HomePage.jsx'

const ImpactPage = lazy(() => import('./features/impact/ImpactPage.jsx'))

export default function App() {
  return (
    <Suspense fallback={<p role="status">Loading Our Impact…</p>}>
      <Routes>
        <Route element={<RootLayout />}>
          <Route index element={<HomePage />} />
          <Route path="impact" element={<ImpactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
