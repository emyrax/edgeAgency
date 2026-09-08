import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut as fbSignOut,
  type User,
} from 'firebase/auth'
import {
  doc,
  getDoc,
  onSnapshot,
  setDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
  writeBatch,
} from 'firebase/firestore'
import { getFirebase, googleProvider, isFirebaseConfigured } from '../lib/firebase'
import { seedStaticPosts } from '../lib/blogStore'

export type AdminRole = 'super_admin' | 'admin'

export type AdminProfile = {
  email: string
  name?: string
  role: AdminRole
  blocked?: boolean
  addedBy?: string
  uid?: string
  createdAt?: { seconds: number } | null
}

type AuthState = {
  ready: boolean
  configured: boolean
  user: User | null
  profile: AdminProfile | null
  isAdmin: boolean
  isSuperAdmin: boolean
  authError: string
  signingIn: boolean
  signInWithGoogle: () => Promise<void>
  logout: () => Promise<void>
  addAdmin: (email: string, role: AdminRole) => Promise<void>
  removeAdmin: (email: string) => Promise<void>
  setBlocked: (email: string, blocked: boolean) => Promise<void>
}

const Ctx = createContext<AuthState | null>(null)
const emailKey = (e: string) => e.trim().toLowerCase()

export function AuthProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false)
  const [configured] = useState(isFirebaseConfigured())
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<AdminProfile | null>(null)
  const [authError, setAuthError] = useState('')
  const [signingIn, setSigningIn] = useState(false)

  useEffect(() => {
    if (!configured) {
      setReady(true)
      return
    }
    const { auth } = getFirebase()
    const unsub = onAuthStateChanged(auth!, (u) => {
      setUser(u)
      setReady(true)
    })
    return unsub
  }, [configured])

  useEffect(() => {
    if (!configured || !user?.email) {
      setProfile(null)
      return
    }
    const { db } = getFirebase()
    const ref = doc(db!, 'admins', emailKey(user.email))
    const unsub = onSnapshot(
      ref,
      (snap) => {
        if (snap.exists()) setProfile({ email: snap.id, ...(snap.data() as Omit<AdminProfile, 'email'>) })
        else setProfile(null)
        if (snap.exists() && !snap.data().blocked) {
          updateDoc(ref, { lastLoginAt: serverTimestamp(), uid: user.uid }).catch(() => {})
        }
      },
      () => setProfile(null),
    )
    return unsub
  }, [configured, user])

  const signInWithGoogle = async () => {
    setAuthError('')
    setSigningIn(true)
    try {
      const { auth, db } = getFirebase()
      const cred = await signInWithPopup(auth!, googleProvider)
      const email = cred.user.email?.toLowerCase()
      if (!email) throw new Error('no-email')
      const snap = await getDoc(doc(db!, 'admins', email))
      if (snap.exists() && snap.data().blocked === true) {
        await fbSignOut(auth!)
        setAuthError('This account has been blocked by an administrator.')
        return
      }
      if (!snap.exists()) {
        // Founder bootstrap: the very first sign-in claims super_admin when no admin exists yet
        const claimRef = doc(db!, 'settings', 'founder_claim')
        const claim = await getDoc(claimRef)
        if (claim.exists()) {
          await fbSignOut(auth!)
          setAuthError("You're not on the admin list. Ask a super admin to invite you.")
          return
        }
        const batch = writeBatch(db!)
        batch.set(doc(db!, 'admins', email), {
          email,
          name: cred.user.displayName ?? '',
          role: 'super_admin',
          blocked: false,
          addedBy: 'founder-bootstrap',
          uid: cred.user.uid,
          createdAt: serverTimestamp(),
        })
        batch.set(claimRef, { claimedBy: email, at: serverTimestamp() })
        await batch.commit()
      }
    } catch (err) {
      const code = (err as { code?: string }).code ?? ''
      if (code.includes('popup-closed') || code.includes('cancelled-popup')) {
        // user closed the popup — not an error worth surfacing
      } else if (code.includes('popup-blocked')) {
        setAuthError('Popup blocked by the browser. Allow popups and try again.')
      } else {
        setAuthError((err as Error).message || 'Sign-in failed. Try again.')
      }
    } finally {
      setSigningIn(false)
    }
  }

  const logout = async () => {
    const { auth } = getFirebase()
    if (auth) await fbSignOut(auth)
    setProfile(null)
    setAuthError('')
  }

  const requireSuper = () => {
    if (!profile || profile.role !== 'super_admin' || profile.blocked) {
      throw new Error('Only super admins can manage the team.')
    }
  }

  const addAdmin = async (rawEmail: string, role: AdminRole) => {
    requireSuper()
    const email = emailKey(rawEmail)
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) throw new Error('Enter a valid email address.')
    const { db, auth } = getFirebase()
    const ref = doc(db!, 'admins', email)
    const snap = await getDoc(ref)
    if (snap.exists()) {
      await updateDoc(ref, { role, blocked: false })
    } else {
      await setDoc(ref, {
        email,
        role,
        addedBy: user?.email ?? '',
        createdAt: serverTimestamp(),
        blocked: false,
        name: '',
      })
    }
    void auth
  }

  const removeAdmin = async (rawEmail: string) => {
    requireSuper()
    if (emailKey(rawEmail) === emailKey(user?.email ?? '')) throw new Error("You can't remove yourself.")
    const { db } = getFirebase()
    await deleteDoc(doc(db!, 'admins', emailKey(rawEmail)))
  }

  const setBlocked = async (rawEmail: string, blocked: boolean) => {
    requireSuper()
    if (emailKey(rawEmail) === emailKey(user?.email ?? '')) throw new Error("You can't block yourself.")
    const { db } = getFirebase()
    await updateDoc(doc(db!, 'admins', emailKey(rawEmail)), { blocked })
  }

  const isAdmin = Boolean(profile && !profile.blocked)

  // Seed the Firestore blog with the 6 starter posts the first time an admin signs in.
  // Idempotent — no-op once the collection is non-empty.
  useEffect(() => {
    if (!configured || !isAdmin) return
    void seedStaticPosts().catch(() => {})
  }, [configured, isAdmin])

  return (
    <Ctx.Provider
      value={{
        ready,
        configured,
        user,
        profile,
        isAdmin,
        isSuperAdmin: isAdmin && profile!.role === 'super_admin',
        authError,
        signingIn,
        signInWithGoogle,
        logout,
        addAdmin,
        removeAdmin,
        setBlocked,
      }}
    >
      {children}
    </Ctx.Provider>
  )
}

export function useAuth(): AuthState {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
