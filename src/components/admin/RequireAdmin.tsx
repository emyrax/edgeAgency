import { Navigate, useLocation } from 'react-router-dom'
import { useEffect, type ReactNode } from 'react'
import { useAuth } from '../../context/AuthContext'
import { Sparkles, ShieldAlert } from 'lucide-react'

export default function RequireAdmin({ children }: { children: ReactNode }) {
  const { ready, configured, user, profile, authError, signInWithGoogle, signingIn } = useAuth()
  const location = useLocation()

  useEffect(() => {
    document.title = 'Admin — The Edge Agent'
  }, [])

  if (!configured) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-base px-4">
        <div className="glass max-w-md rounded-3xl p-8 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-navy text-white">
            <ShieldAlert size={22} />
          </span>
          <h1 className="mt-5 text-xl font-bold text-ink">Firebase not configured</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Add your Firebase credentials to the <code className="font-mono text-frost">.env</code> file
            (<span className="font-mono">VITE_FIREBASE_*</span>) and restart the dev server to enable
            the admin gateway.
          </p>
        </div>
      </main>
    )
  }

  if (!ready) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-base">
        <div className="flex items-center gap-3 text-muted">
          <Sparkles size={18} className="animate-spin text-frost" />
          <span className="font-mono text-xs uppercase tracking-[0.25em]">Checking access…</span>
        </div>
      </main>
    )
  }

  if (!user || !profile || profile.blocked) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-base px-4">
        {!user ? (
          <Navigate to="/admin/login" state={{ from: location }} replace />
        ) : (
          <div className="glass max-w-md rounded-3xl p-8 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-500/10 text-red-500">
              <ShieldAlert size={22} />
            </span>
            <h1 className="mt-5 text-xl font-bold text-ink">Access denied</h1>
            <p className="mt-3 break-all text-sm leading-relaxed text-muted">
              {authError ||
                `The account ${user.email ?? ''} doesn't have admin access to this area.`}
            </p>
            <button
              type="button"
              onClick={() => void signInWithGoogle()}
              disabled={signingIn}
              className="btn-glow mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-navy px-6 py-2.5 text-sm font-semibold text-white transition-transform duration-300 hover:scale-[1.03] disabled:opacity-50"
            >
              Try another account
            </button>
          </div>
        )}
      </div>
    )
  }

  return <>{children}</>
}
