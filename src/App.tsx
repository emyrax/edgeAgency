import { Routes, Route } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import LandingPage from './pages/LandingPage'
import AboutPage from './pages/AboutPage'
import BlogLayout from './components/BlogLayout'
import BlogIndex from './pages/BlogIndex'
import BlogPost from './pages/BlogPost'

const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'))
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'))
const RequireAdmin = lazy(() => import('./components/admin/RequireAdmin'))
const Overview = lazy(() => import('./pages/admin/Overview'))
const BlogManager = lazy(() => import('./pages/admin/BlogManager'))
const PostEditor = lazy(() => import('./pages/admin/PostEditor'))
const SeoTools = lazy(() => import('./pages/admin/SeoTools'))
const TeamManager = lazy(() => import('./pages/admin/TeamManager'))
const AdminSettings = lazy(() => import('./pages/admin/AdminSettings'))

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
      <Route path="/about" element={<AboutPage />} />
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
      >
        <Route index element={<Suspense fallback={<AdminFallback />}><Overview /></Suspense>} />
        <Route path="blog" element={<Suspense fallback={<AdminFallback />}><BlogManager /></Suspense>} />
        <Route path="blog/new" element={<Suspense fallback={<AdminFallback />}><PostEditor /></Suspense>} />
        <Route path="blog/edit/:id" element={<Suspense fallback={<AdminFallback />}><PostEditor /></Suspense>} />
        <Route path="seo" element={<Suspense fallback={<AdminFallback />}><SeoTools /></Suspense>} />
        <Route path="team" element={<Suspense fallback={<AdminFallback />}><TeamManager /></Suspense>} />
        <Route path="settings" element={<Suspense fallback={<AdminFallback />}><AdminSettings /></Suspense>} />
      </Route>
      <Route element={<BlogLayout />}>
        <Route path="*" element={<BlogPost />} />
      </Route>
    </Routes>
  )
}
