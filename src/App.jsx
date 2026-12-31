import { Navigate, Route, Routes } from 'react-router'
import RootLayout from './components/layout/RootLayout.jsx'
import HomePage from './features/home/HomePage.jsx'
import ImpactPage from './features/impact/ImpactPage.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<HomePage />} />
        <Route path="impact" element={<ImpactPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
