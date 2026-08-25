import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import logo from '../../assets/logo.jpg'

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#4285F4"
        d="M23.5 12.3c0-.9-.1-1.5-.3-2.2H12v4.1h6.5c-.1 1.1-.8 2.7-2.4 3.8l3.7 2.9c2.3-2.1 3.7-5.1 3.7-8.6Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.7-2.9c-1 .7-2.4 1.2-4.2 1.2-3.2 0-5.9-2.1-6.8-5l-3.9 3C3.3 21.3 7.3 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.2 14.4c-.2-.7-.4-1.5-.4-2.4s.2-1.7.4-2.4l-3.9-3C.5 8.2 0 10 0 12s.5 3.8 1.3 5.4l3.9-3Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.7c1.8 0 3 .8 3.7 1.4l3.3-3.2C17.9 1.1 15.2 0 12 0 7.3 0 3.3 2.7 1.3 6.6l3.9 3c.9-2.9 3.6-4.9 6.8-4.9Z"
      />
    </svg>
  )
}

export default function AdminLogin() {
  const { configured, user, profile, signingIn, authError, signInWithGoogle } = useAuth()
  const location = useLocation()
  const from = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname ?? '/admin'

  if (!configured) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-base px-4">
        <div className="glass max-w-md rounded-3xl p-8 text-center">
          <h1 className="text-xl font-bold text-ink">Firebase not configured</h1>
          <p className="mt-3 text-sm text-muted">
            Add <span className="font-mono">VITE_FIREBASE_*</span> keys to your .env and restart.
          </p>
        </div>
      </main>
    )
  }

  if (user && profile && !profile.blocked) {
    return <Navigate to={from} replace />
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-base px-4">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/3 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[110px]" />
      </div>

      <div className="glass relative w-full max-w-sm rounded-3xl p-8 text-center sm:p-10">
        <img
          src={logo}
          alt="The Edge Agent"
          width={56}
          height={56}
          className="mx-auto h-14 w-14 rounded-xl object-cover shadow-[0_0_30px_rgba(29,79,143,0.35)]"
        />
        <p className="mt-5 font-mono text-[10px] font-semibold uppercase tracking-[0.35em] text-frost">
          The Edge Agent
        </p>
        <h1 className="mt-2 text-2xl font-extrabold text-ink">Admin Gateway</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Restricted area. Sign in with an authorized Google account.
        </p>

        {(authError || (user && (!profile || profile.blocked))) && (
          <div className="mt-5 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-xs font-medium leading-relaxed text-red-600">
            {authError ||
              'Access denied for this account. Ask a super admin to invite you or try another account.'}
          </div>
        )}

        <button
          type="button"
          onClick={() => void signInWithGoogle()}
          disabled={signingIn}
          className="btn-glow mt-7 flex w-full items-center justify-center gap-3 rounded-full border border-frost/15 bg-white px-5 py-3 text-sm font-semibold text-ink shadow-sm transition-all duration-300 hover:scale-[1.02] hover:border-frost/30 disabled:opacity-60 disabled:hover:scale-100"
        >
          {signingIn ? (
            'Signing in…'
          ) : (
            <>
              <GoogleIcon />
              Continue with Google
            </>
          )}
        </button>

        <p className="mt-6 font-mono text-[10px] uppercase tracking-wider text-muted/60">
          Invited members only · All access is logged
        </p>
      </div>
    </main>
  )
}
