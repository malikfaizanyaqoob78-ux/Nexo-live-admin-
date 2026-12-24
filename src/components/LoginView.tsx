import React, { useState } from 'react';
import {
  Lock,
  ShieldCheck,
  Zap,
  Mail,
  KeyRound,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
  LogOut,
  ExternalLink,
  RefreshCw,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import {
  loginWithGoogle,
  loginWithEmail,
  triggerVerificationEmail,
  triggerPasswordReset,
  logoutAdmin,
  firebaseConfig,
} from '../lib/firebase';

interface LoginViewProps {
  blockedUser: User | null;
  blockedReason: 'unverified_email' | 'not_admin' | null;
  onRecheckVerification: () => Promise<void>;
}

function parseAuthError(err: unknown): { message: string; showEnableEmailHint?: boolean } {
  const code = (err as { code?: string })?.code || '';
  if (code === 'auth/operation-not-allowed') {
    return {
      message:
        'Email/Password sign-in is not yet enabled in Firebase Console. Enable it under Authentication > Sign-in method.',
      showEnableEmailHint: true,
    };
  }
  if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
    return { message: 'Invalid admin email or password. Please verify your credentials and try again.' };
  }
  if (code === 'auth/invalid-email') {
    return { message: 'Please enter a valid email address.' };
  }
  if (code === 'auth/popup-closed-by-user') {
    return { message: 'Google sign-in popup was closed before completing.' };
  }
  if (code === 'auth/too-many-requests') {
    return { message: 'Too many failed attempts. Please wait a moment and try again.' };
  }
  if (code === 'auth/network-request-failed') {
    return { message: 'Network error while connecting to Firebase Authentication.' };
  }
  return {
    message: err instanceof Error ? err.message : 'Unable to sign in. Please try again.',
  };
}

export function LoginView({
  blockedUser,
  blockedReason,
  onRecheckVerification,
}: LoginViewProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loadingGoogle, setLoadingGoogle] = useState(false);
  const [loadingEmail, setLoadingEmail] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [showEnableEmailHint, setShowEnableEmailHint] = useState(false);
  const [rechecking, setRechecking] = useState(false);

  const authConsoleUrl = `https://console.firebase.google.com/project/${firebaseConfig.projectId}/authentication/providers`;

  const handleGoogleSignIn = async () => {
    setError('');
    setNotice('');
    setShowEnableEmailHint(false);
    setLoadingGoogle(true);
    try {
      await loginWithGoogle();
    } catch (err) {
      const parsed = parseAuthError(err);
      setError(parsed.message);
      setShowEnableEmailHint(Boolean(parsed.showEnableEmailHint));
    } finally {
      setLoadingGoogle(false);
    }
  };

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError('Please enter both your admin email and password.');
      return;
    }
    setError('');
    setNotice('');
    setShowEnableEmailHint(false);
    setLoadingEmail(true);
    try {
      await loginWithEmail(email, password);
    } catch (err) {
      const parsed = parseAuthError(err);
      setError(parsed.message);
      setShowEnableEmailHint(Boolean(parsed.showEnableEmailHint));
    } finally {
      setLoadingEmail(false);
    }
  };

  const handlePasswordReset = async () => {
    if (!email.trim()) {
      setError('Enter your admin email address first to receive a password reset link.');
      return;
    }
    setError('');
    setNotice('');
    try {
      await triggerPasswordReset(email);
      setNotice('Password reset instructions sent to your email address.');
    } catch (err) {
      const parsed = parseAuthError(err);
      setError(parsed.message);
      setShowEnableEmailHint(Boolean(parsed.showEnableEmailHint));
    }
  };

  const handleResendVerification = async () => {
    if (!blockedUser) return;
    setError('');
    setNotice('');
    try {
      await triggerVerificationEmail(blockedUser);
      setNotice(`Verification link sent to ${blockedUser.email}. Verify your email, then click Check Status.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not send verification email.');
    }
  };

  const handleCheckStatus = async () => {
    setRechecking(true);
    setError('');
    try {
      await onRecheckVerification();
    } finally {
      setRechecking(false);
    }
  };

  return (
    <div className="min-h-screen nexo-login-bg flex flex-col relative overflow-hidden">
      {/* Subtle decorative cosmic wave arcs */}
      <svg
        className="pointer-events-none absolute inset-0 w-full h-full opacity-40"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="waveA" x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0" />
            <stop offset="40%" stopColor="#c084fc" stopOpacity="0.65" />
            <stop offset="75%" stopColor="#ec4899" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#ec4899" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-80 650 C 260 440, 620 790, 980 560 C 1220 400, 1340 420, 1520 300"
          fill="none"
          stroke="url(#waveA)"
          strokeWidth="2.5"
        />
        <path
          d="M-40 720 C 310 520, 720 840, 1120 620 C 1320 510, 1410 470, 1540 390"
          fill="none"
          stroke="url(#waveA)"
          strokeWidth="1.2"
          opacity="0.6"
        />
      </svg>

      {/* Top minimal chrome */}
      <header className="relative z-10 flex items-center justify-between px-6 sm:px-10 py-5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-pink-500 flex items-center justify-center shadow-lg shadow-pink-500/30">
            <svg viewBox="0 0 36 36" className="w-5 h-5" fill="none" aria-hidden="true">
              <path
                d="M7 26V10l10 12V10M20 10l9 16M29 10l-9 16"
                stroke="#ffffff"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <span className="font-display text-base font-bold tracking-wider text-white">
            NEXO <span className="text-pink-400 font-semibold">Live</span>
          </span>
        </div>
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-purple-400/25 text-xs font-medium text-purple-100 backdrop-blur-md">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
          Secure Admin Portal
        </div>
      </header>

      {/* Center Card */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-6">
        <div className="w-full max-w-[440px] rounded-3xl p-7 sm:p-9 bg-[#12062a]/80 backdrop-blur-xl border border-purple-400/30 shadow-[0_24px_80px_-20px_rgba(0,0,0,0.75)]">
          {/* Emblem */}
          <div className="flex flex-col items-center text-center mb-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-pink-500 flex items-center justify-center shadow-[0_0_40px_-6px_rgba(236,72,153,0.7)] mb-4">
              <svg viewBox="0 0 44 44" className="w-10 h-10" fill="none" aria-hidden="true">
                <path
                  d="M8 32V12l12 15V12M24 12l12 20M36 12L24 32"
                  stroke="#ffffff"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="font-display text-2xl font-bold tracking-[0.18em] text-white">
              NEXO
            </div>
            <div className="text-sm tracking-[0.14em] text-purple-200/80 mt-0.5">
              Live Admin
            </div>
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-pink-500/80 to-transparent mt-4" />
          </div>

          {blockedUser ? (
            <div className="space-y-4 text-center">
              <div className="mx-auto w-11 h-11 rounded-xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-300">
                <AlertCircle className="w-6 h-6" />
              </div>
              <h1 className="text-xl font-semibold font-display text-white">
                {blockedReason === 'unverified_email'
                  ? 'Verify Your Admin Email'
                  : 'Access Restricted'}
              </h1>
              <p className="text-sm text-purple-200/75 leading-relaxed">
                {blockedReason === 'unverified_email' ? (
                  <>
                    Signed in as <span className="text-white font-medium">{blockedUser.email}</span>.
                    For security, admin access requires a verified email address.
                  </>
                ) : (
                  <>
                    The account <span className="text-white font-medium">{blockedUser.email}</span>{' '}
                    is not authorized to access the NEXO Live Admin Panel. Only authorized admin
                    accounts can enter.
                  </>
                )}
              </p>

              {notice && (
                <div className="rounded-xl bg-emerald-500/15 border border-emerald-500/35 px-3.5 py-2.5 text-xs text-emerald-200 flex items-start gap-2 text-left">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{notice}</span>
                </div>
              )}
              {error && (
                <div className="rounded-xl bg-rose-500/15 border border-rose-500/35 px-3.5 py-2.5 text-xs text-rose-200 flex items-start gap-2 text-left">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <div className="space-y-2.5 pt-2">
                {blockedReason === 'unverified_email' && (
                  <>
                    <button
                      type="button"
                      onClick={handleResendVerification}
                      className="w-full nexo-btn-primary py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
                    >
                      Send Verification Email
                    </button>
                    <button
                      type="button"
                      onClick={handleCheckStatus}
                      disabled={rechecking}
                      className="w-full py-2.5 rounded-xl text-sm font-medium bg-white/10 hover:bg-white/15 border border-purple-400/30 text-white flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      <RefreshCw className={`w-4 h-4 ${rechecking ? 'animate-spin' : ''}`} />
                      Check Verification Status
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => void logoutAdmin()}
                  className="w-full py-2.5 rounded-xl text-sm font-medium bg-white/5 hover:bg-white/10 border border-white/15 text-purple-100 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out &amp; Switch Account
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="text-center mb-6">
                <h1 className="text-xl font-semibold font-display text-white">Welcome back</h1>
                <p className="text-sm text-purple-200/70 mt-1">
                  Sign in to access the NEXO Live Admin Dashboard
                </p>
              </div>

              {/* Option 1: Continue with Google */}
              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={loadingGoogle || loadingEmail}
                className="w-full h-11 rounded-xl bg-white hover:bg-slate-50 text-slate-900 font-semibold text-sm flex items-center justify-center gap-3 shadow-lg shadow-black/25 transition-all cursor-pointer disabled:opacity-60"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                {loadingGoogle ? 'Connecting to Google…' : 'Continue with Google'}
              </button>

              {/* Divider */}
              <div className="my-5 flex items-center gap-3">
                <div className="h-px flex-1 bg-purple-300/20" />
                <span className="text-[11px] font-medium text-purple-200/55 uppercase tracking-wider">
                  or sign in with email
                </span>
                <div className="h-px flex-1 bg-purple-300/20" />
              </div>

              {/* Option 2: Email + Password */}
              <form onSubmit={handleEmailSignIn} className="space-y-3.5" noValidate>
                <div>
                  <label htmlFor="admin-email" className="block text-xs font-medium text-purple-200/80 mb-1.5">
                    Admin Email
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-purple-300/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="admin-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="admin@nexolive.com"
                      className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-white/[0.06] border border-purple-400/25 focus:border-pink-400/70 focus:outline-none text-sm text-white placeholder:text-purple-300/40 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label htmlFor="admin-password" className="text-xs font-medium text-purple-200/80">
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={handlePasswordReset}
                      className="text-xs text-pink-300 hover:text-pink-200 transition-colors cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 text-purple-300/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="admin-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full h-11 pl-10 pr-10 rounded-xl bg-white/[0.06] border border-purple-400/25 focus:border-pink-400/70 focus:outline-none text-sm text-white placeholder:text-purple-300/40 transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-purple-300/70 hover:text-white cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {error && (
                  <div className="rounded-xl bg-rose-500/15 border border-rose-500/35 px-3.5 py-2.5 text-xs text-rose-200 space-y-2">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{error}</span>
                    </div>
                    {showEnableEmailHint && (
                      <a
                        href={authConsoleUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-pink-300 hover:text-pink-200 font-medium underline underline-offset-2"
                      >
                        Open Firebase Sign-in Providers
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                )}

                {notice && (
                  <div className="rounded-xl bg-emerald-500/15 border border-emerald-500/35 px-3.5 py-2.5 text-xs text-emerald-200 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{notice}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loadingEmail || loadingGoogle}
                  className="w-full h-11 nexo-btn-primary rounded-xl text-sm font-semibold cursor-pointer disabled:opacity-60 mt-1"
                >
                  {loadingEmail ? 'Signing in…' : 'Sign In with Email'}
                </button>
              </form>

              {/* Admin-only notice */}
              <div className="mt-5 rounded-xl bg-purple-950/55 border border-purple-400/25 px-4 py-3 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-violet-500/20 border border-violet-400/35 flex items-center justify-center text-pink-300 shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="text-left min-w-0">
                  <p className="text-xs font-semibold text-white">
                    Only <span className="text-pink-400">admin account</span> can enter
                  </p>
                  <p className="text-[11px] text-purple-200/65">
                    Access is restricted to authorized administrators.
                  </p>
                </div>
              </div>

              {/* Trust row */}
              <div className="mt-5 pt-4 border-t border-white/10 grid grid-cols-3 gap-2 text-center">
                <div className="flex flex-col items-center gap-1">
                  <Lock className="w-3.5 h-3.5 text-purple-300" />
                  <span className="text-[10px] font-medium text-white">Protected</span>
                  <span className="text-[10px] text-purple-200/50">256-bit SSL</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-purple-300" />
                  <span className="text-[10px] font-medium text-white">Authorized</span>
                  <span className="text-[10px] text-purple-200/50">Access Only</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-pink-400" />
                  <span className="text-[10px] font-medium text-white">Secure</span>
                  <span className="text-[10px] text-purple-200/50">Admin Session</span>
                </div>
              </div>
            </>
          )}
        </div>
      </main>

      <footer className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-6 sm:px-10 py-4 text-[11px] text-purple-200/50">
        <span>NEXO Live Admin Console</span>
        <span>Protected by Firebase Authentication</span>
      </footer>
    </div>
  );
}
