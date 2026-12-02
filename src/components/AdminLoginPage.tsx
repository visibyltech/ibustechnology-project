import React, { useState } from 'react';
import { signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { Eye, EyeOff, Lock, Mail, ShieldCheck, ArrowLeft } from 'lucide-react';
import { auth } from '../lib/firebase';

const ADMIN_EMAIL = 'ibustechnologyltd1@gmail.com';

export const AdminLoginPage: React.FC = () => {
  const [email, setEmail] = useState(ADMIN_EMAIL);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
      if ((credential.user.email || '').toLowerCase() !== ADMIN_EMAIL) {
        await signOut(auth);
        setError('This sign-in page is reserved for the iBUS administrator account.');
        return;
      }
      window.location.replace('/admin');
    } catch (err) {
      const code = (err as { code?: string })?.code || '';
      setError(code === 'auth/invalid-credential' || code === 'auth/wrong-password'
        ? 'The administrator email or password is incorrect.'
        : code === 'auth/too-many-requests'
          ? 'Too many attempts. Please wait a moment and try again.'
          : 'We could not sign you in. Please check your details and try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="min-h-[100dvh] bg-[#0b0e14] px-4 py-8 text-slate-100 flex items-center justify-center">
      <div className="w-full max-w-md rounded-3xl border border-[#303949] bg-[#151b26] p-6 shadow-2xl sm:p-9">
        <a href="/" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-amber-400">
          <ArrowLeft className="h-4 w-4" /> Back to store
        </a>
        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400 text-black">
          <ShieldCheck className="h-8 w-8" />
        </div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">iBUS secure access</p>
        <h1 className="mt-2 text-3xl font-black text-white">Administrator sign in</h1>
        <p className="mt-2 text-sm leading-6 text-slate-400">This dedicated page is for the iBUS website administrator. Customers should continue using the normal customer sign-in.</p>
        <form onSubmit={submit} className="mt-8 space-y-5">
          <label className="block text-sm font-semibold text-slate-300">
            Administrator email
            <span className="mt-2 flex items-center gap-3 rounded-xl border border-[#394355] bg-[#0e131c] px-4">
              <Mail className="h-5 w-5 shrink-0 text-slate-500" />
              <input type="email" required value={email} onChange={e => setEmail(e.target.value)} autoComplete="username" className="w-full bg-transparent py-4 text-sm text-white outline-none" />
            </span>
          </label>
          <label className="block text-sm font-semibold text-slate-300">
            Password
            <span className="mt-2 flex items-center gap-3 rounded-xl border border-[#394355] bg-[#0e131c] px-4 focus-within:border-amber-400">
              <Lock className="h-5 w-5 shrink-0 text-slate-500" />
              <input type={showPassword ? 'text' : 'password'} required value={password} onChange={e => setPassword(e.target.value)} autoComplete="current-password" className="w-full min-w-0 bg-transparent py-4 text-sm text-white outline-none" placeholder="Enter administrator password" />
              <button type="button" onClick={() => setShowPassword(v => !v)} aria-label={showPassword ? 'Hide password' : 'Show password'} className="rounded-md p-1 text-slate-400 hover:text-amber-300">
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </span>
          </label>
          {error && <p role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">{error}</p>}
          <button disabled={busy} className="w-full rounded-xl bg-amber-400 px-5 py-4 text-sm font-extrabold text-black hover:bg-amber-300 disabled:opacity-60">
            {busy ? 'Signing in…' : 'Sign in to admin dashboard'}
          </button>
        </form>
        <p className="mt-6 text-center text-xs leading-5 text-slate-500">Authorized administrator account only. Access is checked again by the application and Firestore security rules.</p>
      </div>
    </main>
  );
};
