import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { collection, onSnapshot, type DocumentData } from 'firebase/firestore'
import { Ban, CheckCircle2, Crown, Loader2, Mail, ShieldCheck, Trash2, UserPlus } from 'lucide-react'
import { useAuth, type AdminProfile } from '../../context/AuthContext'
import { getFirebase } from '../../lib/firebase'

function Stat({ label, value, icon: Icon }: { label: string; value: number | string; icon: typeof Mail }) {
  return (
    <div className="glass flex items-center gap-4 rounded-2xl p-5">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-navy text-white">
        <Icon size={18} />
      </span>
      <div>
        <p className="text-2xl font-extrabold leading-none text-ink">{value}</p>
        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{label}</p>
      </div>
    </div>
  )
}

export default function TeamManager() {
  const { profile, isSuperAdmin, addAdmin, removeAdmin, setBlocked } = useAuth()
  const [team, setTeam] = useState<AdminProfile[]>([])
  const [teamError, setTeamError] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState<'admin' | 'super_admin'>('admin')
  const [busy, setBusy] = useState(false)
  const [actionError, setActionError] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    const { db } = getFirebase()
    if (!db) return
    const unsub = onSnapshot(
      collection(db, 'admins'),
      (snap) => {
        setTeamError('')
        setTeam(
          snap.docs.map((d: { id: string; data(): DocumentData }) => ({
            email: d.id,
            ...(d.data() as Omit<AdminProfile, 'email'>),
          })),
        )
      },
      (err) => setTeamError(err.message || "Couldn't load the team list."),
    )
    return unsub
  }, [])

  const stats = useMemo(
    () => ({
      total: team.length,
      supers: team.filter((t) => t.role === 'super_admin' && !t.blocked).length,
      blocked: team.filter((t) => t.blocked).length,
    }),
    [team],
  )

  const onAdd = async (e: FormEvent) => {
    e.preventDefault()
    setActionError('')
    setNotice('')
    if (!isSuperAdmin) return
    setBusy(true)
    try {
      await addAdmin(email, role)
      setNotice(`${email.trim().toLowerCase()} can now sign in as ${role === 'super_admin' ? 'a super admin' : 'an admin'}.`)
      setEmail('')
    } catch (err) {
      setActionError((err as Error).message)
    } finally {
      setBusy(false)
    }
  }

  const run = async (fn: () => Promise<void>, okMsg?: string) => {
    setActionError('')
    setNotice('')
    try {
      await fn()
      if (okMsg) setNotice(okMsg)
    } catch (err) {
      setActionError((err as Error).message)
    }
  }

  const statusOf = (m: AdminProfile) =>
    m.blocked ? 'Blocked' : m.uid ? 'Active' : 'Pending first sign-in'

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-ink sm:text-3xl">Access control</h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
        Manage who can enter the admin gateway. Invited members get access the moment they sign in
        with Google using their invited email.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <Stat label="Team members" value={stats.total} icon={ShieldCheck} />
        <Stat label="Super admins" value={stats.supers} icon={Crown} />
        <Stat label="Blocked" value={stats.blocked} icon={Ban} />
      </div>

      {(notice || actionError || teamError) && (
        <div
          className={`mt-6 rounded-2xl px-5 py-3.5 text-sm font-medium ${
            actionError || teamError
              ? 'border border-red-500/20 bg-red-500/10 text-red-600'
              : 'border border-emerald-500/25 bg-emerald-500/10 text-emerald-700'
          }`}
        >
          {notice || actionError || teamError}
        </div>
      )}

      {isSuperAdmin && (
        <form onSubmit={onAdd} className="glass mt-8 flex flex-col gap-3 rounded-2xl p-5 sm:flex-row sm:items-center">
          <div className="flex h-11 min-w-0 flex-1 items-center gap-2 rounded-full border border-frost/15 bg-white/70 px-4 transition-colors focus-within:border-frost/40">
            <Mail size={15} className="shrink-0 text-muted" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="teammate@company.com"
              aria-label="Email address to invite"
              maxLength={120}
              className="h-full min-w-0 flex-1 bg-transparent text-sm text-ink placeholder:text-muted/50 focus:outline-none focus:ring-0"
            />
          </div>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as 'admin' | 'super_admin')}
            aria-label="Role"
            className="h-11 rounded-full border border-frost/15 bg-white/70 px-4 text-sm font-semibold text-ink focus:outline-none focus:ring-0"
          >
            <option value="admin">Admin</option>
            <option value="super_admin">Super admin</option>
          </select>
          <button
            type="submit"
            disabled={busy || !email.trim()}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-navy px-6 text-sm font-bold text-white transition-transform duration-200 hover:scale-[1.03] disabled:opacity-50 disabled:hover:scale-100"
          >
            {busy ? <Loader2 size={15} className="animate-spin" /> : <UserPlus size={15} />}
            Invite
          </button>
        </form>
      )}

      <div className="glass mt-8 overflow-hidden rounded-3xl">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-frost/10 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                <th className="px-5 py-4">Member</th>
                <th className="px-5 py-4">Role</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Added by</th>
                {isSuperAdmin && <th className="px-5 py-4 text-right">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {team.map((m) => {
                const self = m.email === profile?.email
                return (
                  <tr key={m.email} className={`border-b border-frost/5 last:border-0 ${self ? 'bg-frost/5' : ''}`}>
                    <td className="px-5 py-4">
                      <p className="font-semibold text-ink">
                        {m.name || m.email.split('@')[0]}
                        {self && <span className="ml-2 font-mono text-[10px] uppercase text-frost">you</span>}
                      </p>
                      <p className="mt-0.5 text-xs text-muted">{m.email}</p>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider ${
                          m.role === 'super_admin' ? 'bg-frost/15 text-frost' : 'bg-primary/10 text-muted'
                        }`}
                      >
                        {m.role === 'super_admin' && <Crown size={11} />}
                        {m.role.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                          m.blocked ? 'text-red-500' : m.uid ? 'text-emerald-600' : 'text-amber-600'
                        }`}
                      >
                        {m.blocked ? <Ban size={12} /> : <CheckCircle2 size={12} />}
                        {statusOf(m)}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-xs text-muted">{m.addedBy || '—'}</td>
                    {isSuperAdmin && (
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2">
                          {!self && (
                            <>
                              <button
                                type="button"
                                onClick={() => void run(() => setBlocked(m.email, !m.blocked), m.blocked ? 'Unblocked.' : 'Blocked.')}
                                className={`rounded-full p-2 transition-colors ${
                                  m.blocked
                                    ? 'text-emerald-600 hover:bg-emerald-500/10'
                                    : 'text-amber-600 hover:bg-amber-500/10'
                                }`}
                                title={m.blocked ? 'Unblock' : 'Block'}
                              >
                                <Ban size={15} />
                              </button>
                              <button
                                type="button"
                                onClick={() => void run(() => removeAdmin(m.email), `${m.email} removed.`)}
                                className="rounded-full p-2 text-red-500 transition-colors hover:bg-red-500/10"
                                title="Remove from team"
                              >
                                <Trash2 size={15} />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                )
              })}
              {team.length === 0 && !teamError && (
                <tr>
                  <td colSpan={5} className="px-5 py-10 text-center text-muted">
                    No members yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <p className="mt-6 font-mono text-[10px] uppercase tracking-wider text-muted/60">
        Firestore security rules enforce these permissions server-side · Blocked accounts are signed out of the gateway automatically
      </p>
    </div>
  )
}
