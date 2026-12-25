import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  LogOut,
  RefreshCw,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import {
  loginWithGoogle,
  triggerVerificationEmail,
  logoutAdmin,
} from '../lib/firebase';

const NEXO_LOGO_SRC = `${import.meta.env.BASE_URL}assets/aistudio/NEXO_Live______67c03e9d.webp`;

interface LoginViewProps {
  blockedUser: User | null;
  blockedReason: 'unverified_email' | 'not_admin' | null;
  onRecheckVerification: () => Promise<void>;
}

function parseAuthError(err: unknown): string {
  const code = (err as { code?: string })?.code || '';
  if (code === 'auth/popup-closed-by-user') {
    return 'Google sign-in popup was closed before completing.';
  }
  if (code === 'auth/popup-blocked') {
    return 'Popup was blocked by your browser. Please allow popups for this site and try again.';
  }
  if (code === 'auth/operation-not-allowed') {
    return 'Google sign-in is not enabled in Firebase Console (Authentication > Sign-in method).';
  }
  if (code === 'auth/unauthorized-domain') {
    const host = typeof window !== 'undefined' ? window.location.hostname : 'this domain';
    return `Domain "${host}" is not authorized in Firebase Authentication > Settings > Authorized domains.`;
  }
  if (code === 'auth/network-request-failed') {
    return 'Network error while connecting to Firebase Authentication.';
  }
  return err instanceof Error ? err.message : 'Unable to sign in. Please try again.';
}

export function LoginView({
  blockedUser,
  blockedReason,
  onRecheckVerification,
}: LoginViewProps) {
  const [loadingGoogle, setLoadingGoogle] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [rechecking, setRechecking] = useState(false);

  const handleGoogleSignIn = async () => {
    setError('');
    setNotice('');
    setLoadingGoogle(true);
    try {
      await loginWithGoogle();
    } catch (err) {
      setError(parseAuthError(err));
    } finally {
      setLoadingGoogle(false);
    }
  };

  const handleResendVerification = async () => {
    if (!blockedUser) return;
    setError('');
    setNotice('');
    try {
      await triggerVerificationEmail(blockedUser);
      setNotice(`Verification link sent to ${blockedUser.email}. Verify it, then click Check Verification Status.`);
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
    <div className="min-h-screen nexo-login-bg flex items-center justify-center p-4">
      <div className="w-full max-w-[400px] rounded-3xl p-8 bg-[#12062a]/85 backdrop-blur-xl border border-purple-400/30 shadow-[0_24px_80px_-20px_rgba(0,0,0,0.75)]">
        {/* Exact uploaded NEXO Live logo on top */}
        <div className="flex justify-center mb-7">
          <div className="w-28 h-28 rounded-[24px] overflow-hidden shadow-[0_0_40px_-8px_rgba(236,72,153,0.7)] border border-pink-400/30 bg-[#1a0533]">
            <img
              src={NEXO_LOGO_SRC}
              alt="NEXO Live"
              className="w-full h-full object-cover scale-[1.19]"
            />
          </div>
        </div>

        {blockedUser ? (
          <div className="space-y-4 text-center">
            <div className="mx-auto w-11 h-11 rounded-xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-300">
              <AlertCircle className="w-6 h-6" />
            </div>
            <p className="text-sm text-purple-200/85 leading-relaxed">
              {blockedReason === 'unverified_email' ? (
                <>
                  Verify <span className="text-white font-medium">{blockedUser.email}</span> to enter.
                </>
              ) : (
                <>
                  <span className="text-white font-medium">{blockedUser.email}</span> is not authorized.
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

            <div className="space-y-2.5 pt-1">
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
                Sign Out
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={loadingGoogle}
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

            {error && (
              <div
                role="alert"
                className="rounded-xl bg-rose-500/15 border border-rose-500/35 px-3.5 py-2.5 text-xs text-rose-200 flex items-start gap-2"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
