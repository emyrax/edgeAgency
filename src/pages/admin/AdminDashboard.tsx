import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import {
  ArrowLeft,
  FileText,
  KeyRound,
  LayoutDashboard,
  Loader2,
  LogOut,
  Menu,
  Settings,
  ShieldCheck,
  X,
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useAutoPostConfig, useAutoPostRunner } from '../../lib/autoPost'

const NAV = [
  { to: '/admin', end: true, icon: LayoutDashboard, label: 'Overview' },
  { to: '/admin/blog', icon: FileText, label: 'Blog' },
  { to: '/admin/seo', icon: KeyRound, label: 'SEO & AI' },
  { to: '/admin/team', icon: ShieldCheck, label: 'Team' },
  { to: '/admin/settings', icon: Settings, label: 'Settings' },
]

export default function AdminDashboard() {
  const { user, profile, logout } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const autoCfg = useAutoPostConfig()
  const runner = useAutoPostRunner(autoCfg, true)

  // Close mobile drawer on navigation
  useEffect(() => setMobileOpen(false), [location.pathname])

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 px-5 pb-6 pt-6">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-frost to-primary text-sm font-black text-white shadow-lg">
          EA
        </span>
        <div className="min-w-0">
          <p className="truncate font-mono text-xs font-bold tracking-[0.18em] text-white">EDGE ADMIN</p>
          <p className="truncate text-[11px] leading-tight text-white/50">{user?.email}</p>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-1 px-3">
        {NAV.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `group relative flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                isActive ? 'bg-white/10 text-white' : 'text-white/55 hover:bg-white/5 hover:text-white/90'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={`absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-full bg-gradient-to-b from-frost to-primary transition-opacity ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                <item.icon size={17} className="shrink-0" />
                {item.label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-white/10 px-3 py-4">
        <span
          className={`mx-3 mb-3 inline-flex rounded-full px-3 py-1 font-mono text-[9px] font-bold uppercase tracking-wider ${
            profile?.role === 'super_admin' ? 'bg-frost/25 text-frost' : 'bg-white/10 text-white/60'
          }`}
        >
          {profile?.role ?? '…'}
        </span>
        <div className="flex flex-col gap-1 px-1">
          <LinkToSite />
          <button
            type="button"
            onClick={() => void logout()}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold text-white/55 transition-colors hover:bg-white/5 hover:text-white"
          >
            <LogOut size={16} className="shrink-0" />
            Sign out
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <main className="min-h-screen bg-base">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[248px] bg-navy lg:block">{sidebar}</aside>

      {/* Mobile top bar + drawer */}
      <div className="sticky top-0 z-40 flex items-center justify-between border-b border-frost/10 bg-base/90 px-4 py-3 backdrop-blur-lg lg:hidden">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-frost/15 text-muted"
            aria-label="Open menu"
          >
            <Menu size={16} />
          </button>
          <span className="font-mono text-xs font-bold tracking-[0.18em] text-ink">EDGE ADMIN</span>
        </div>
        <a href="/" className="text-xs font-bold text-primary hover:underline">
          View site ↗
        </a>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-navy/50 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-[260px] bg-navy shadow-2xl">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="absolute right-3 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-full text-white/60 hover:bg-white/10 hover:text-white"
              aria-label="Close menu"
            >
              <X size={16} />
            </button>
            {sidebar}
          </aside>
        </div>
      )}

      {/* Content */}
      <div className="lg:pl-[248px]">
        {(runner.justGenerated || runner.lastError || runner.running || (autoCfg?.enabled && autoCfg.lastError)) && (
          <div className="mx-auto mt-4 max-w-6xl px-4 sm:px-6">
            <div
              className={`rounded-2xl px-5 py-3.5 text-sm font-medium ${
                runner.lastError || (autoCfg?.enabled && autoCfg.lastError)
                  ? 'border border-red-500/20 bg-red-500/10 text-red-600'
                  : 'border border-frost/20 bg-frost/10 text-primary'
              }`}
            >
              {runner.running ? (
                <span className="inline-flex items-center gap-2">
                  <Loader2 size={14} className="animate-spin" /> AI agent is writing a new draft…
                </span>
              ) : runner.justGenerated ? (
                <span>
                  AI draft ready:{' '}
                  <NavLink to="/admin/blog" className="font-bold underline underline-offset-2">
                    “{runner.justGenerated}” — review it now
                  </NavLink>
                </span>
              ) : (
                `Autopilot error: ${runner.lastError || autoCfg?.lastError || 'unknown error'}${
                  autoCfg?.lastErrorAt ? ` (${autoCfg.lastErrorAt.toLocaleString()})` : ''
                }`
              )}
            </div>
          </div>
        )}

        <div className="mx-auto max-w-6xl px-4 pb-24 pt-8 sm:px-6 lg:pt-10">
          <Outlet />
        </div>

        <footer className="pb-8 pt-2 text-center font-mono text-[9px] uppercase tracking-wider text-muted/50 lg:pl-[248px]">
          The Edge Agent · admin gateway · secured by Firestore rules
        </footer>
      </div>
    </main>
  )
}

function LinkToSite() {
  return (
    <a
      href="/"
      className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold text-white/55 transition-colors hover:bg-white/5 hover:text-white"
    >
      <ArrowLeft size={16} className="shrink-0 rotate-180" />
      View live site
    </a>
  )
}
