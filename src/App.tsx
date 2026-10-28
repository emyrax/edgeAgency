import { lazy, Suspense, useEffect, type ReactNode } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import HomePage from './pages/HomePage'

const PlatformPage = lazy(() => import('./pages/PlatformPage'))
const FeaturePage = lazy(() => import('./pages/FeaturePage'))
const EnterprisePage = lazy(() => import('./pages/EnterprisePage'))
const IntegrationPage = lazy(() => import('./pages/IntegrationPage'))
const PricingPage = lazy(() => import('./pages/PricingPage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const BookDemoPage = lazy(() => import('./pages/BookDemoPage'))
const FaqPage = lazy(() => import('./pages/FaqPage'))
const LegalPage = lazy(() => import('./pages/LegalPage'))
const BlogIndex = lazy(() => import('./pages/BlogIndex'))
const BlogPost = lazy(() => import('./pages/BlogPost'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))
const ValinoCommunityPage = lazy(() => import('./features/valino-community/ValinoCommunityPage'))

const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'))
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'))
const Overview = lazy(() => import('./pages/admin/Overview'))
const BlogManager = lazy(() => import('./pages/admin/BlogManager'))
const PostEditor = lazy(() => import('./pages/admin/PostEditor'))
const SeoTools = lazy(() => import('./pages/admin/SeoTools'))
const TeamManager = lazy(() => import('./pages/admin/TeamManager'))
const AdminSettings = lazy(() => import('./pages/admin/AdminSettings'))

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const node = document.getElementById(hash.slice(1))
      if (node) {
        node.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname, hash])

  return null
}

function Loading() {
  return (
    <div className="edgeagen-root flex min-h-screen items-center justify-center">
      <span className="h-6 w-6 animate-spin rounded-full border-2 border-white/15 border-t-ea-orange" />
    </div>
  )
}

function AdminGate({ children }: { children: ReactNode }) {
  const { ready, configured, user } = useAuth()
  const location = useLocation()

  if (!ready) return <Loading />
  if (!configured) return <AdminLogin />
  if (!user) return <Navigate to="/admin/login" replace state={{ from: location }} />
  return <>{children}</>
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/platform" element={<PlatformPage />} />
          <Route path="/feature" element={<FeaturePage />} />
          <Route path="/features" element={<Navigate to="/feature" replace />} />
          <Route path="/enterprise" element={<EnterprisePage />} />
          <Route path="/integration" element={<IntegrationPage />} />
          <Route path="/integrations" element={<Navigate to="/integration" replace />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact-us" element={<ContactPage />} />
          <Route path="/contact" element={<Navigate to="/contact-us" replace />} />
          <Route path="/book-a-demo" element={<BookDemoPage />} />
          <Route path="/get-started" element={<Navigate to="/book-a-demo" replace />} />
          <Route path="/faqs" element={<FaqPage />} />
          <Route path="/legacy" element={<Navigate to="/legal" replace />} />
          <Route path="/legal" element={<LegalPage />} />
          <Route path="/blog" element={<BlogIndex />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/community/valino-comdies" element={<ValinoCommunityPage />} />

          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin"
            element={
              <AdminGate>
                <AdminDashboard />
              </AdminGate>
            }
          >
            <Route index element={<Overview />} />
            <Route path="blog" element={<BlogManager />} />
            <Route path="blog/new" element={<PostEditor />} />
            <Route path="blog/edit/:id" element={<PostEditor />} />
            <Route path="seo" element={<SeoTools />} />
            <Route path="team" element={<TeamManager />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </>
  )
}
