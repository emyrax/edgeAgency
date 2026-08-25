import { Routes, Route } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import LandingPage from './pages/LandingPage'
import BlogLayout from './components/BlogLayout'
import BlogIndex from './pages/BlogIndex'
import BlogPost from './pages/BlogPost'

const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'))
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'))
const RequireAdmin = lazy(() => import('./components/admin/RequireAdmin'))

function AdminFallback() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-base">
      <span className="font-mono text-xs uppercase tracking-[0.3em] text-muted">Loading…</span>
    </main>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route element={<BlogLayout />}>
        <Route path="/blog" element={<BlogIndex />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
      </Route>
      <Route
        path="/admin/login"
        element={
          <Suspense fallback={<AdminFallback />}>
            <AdminLogin />
          </Suspense>
        }
      />
      <Route
        path="/admin"
        element={
          <Suspense fallback={<AdminFallback />}>
            <RequireAdmin>
              <AdminDashboard />
            </RequireAdmin>
          </Suspense>
        }
      />
      <Route element={<BlogLayout />}>
        <Route path="*" element={<BlogPost />} />
      </Route>
    </Routes>
  )
}
