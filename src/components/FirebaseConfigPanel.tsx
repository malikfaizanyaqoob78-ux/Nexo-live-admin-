import React, { useState } from 'react';
import {
  Database,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  Check,
} from 'lucide-react';
import {
  TARGET_PROJECT_ID,
  clearCustomFirebaseConfig,
  firebaseConfig,
  isUsingCustomFirebaseConfig,
  parseFirebaseConfigInput,
  saveCustomFirebaseConfig,
} from '../lib/firebase';

const SAMPLE_PLACEHOLDER = `const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "nexo-live-22916.firebaseapp.com",
  projectId: "nexo-live-22916",
  storageBucket: "nexo-live-22916.firebasestorage.app",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};`;

interface FirebaseConfigPanelProps {
  compact?: boolean;
}

export function FirebaseConfigPanel({ compact = false }: FirebaseConfigPanelProps) {
  const [rawConfig, setRawConfig] = useState('');
  const [databaseId, setDatabaseId] = useState(
    isUsingCustomFirebaseConfig() ? firebaseConfig.firestoreDatabaseId || '(default)' : '(default)'
  );
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const isTargetConnected = firebaseConfig.projectId === TARGET_PROJECT_ID;
  const usingCustom = isUsingCustomFirebaseConfig();

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      const parsed = parseFirebaseConfigInput(rawConfig, databaseId);
      saveCustomFirebaseConfig(parsed);
      setSuccess(
        `Saved config for "${parsed.projectId}" (DB: ${parsed.firestoreDatabaseId}). Reloading to connect…`
      );
      window.setTimeout(() => {
        window.location.reload();
      }, 650);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid firebaseConfig.');
    }
  };

  const handleReset = () => {
    clearCustomFirebaseConfig();
    window.location.reload();
  };

  return (
    <div
      className={`${
        compact
          ? 'rounded-2xl p-4 sm:p-5 bg-[#12062a]/85 backdrop-blur-xl border border-purple-400/30'
          : 'rounded-xl p-4 bg-white/[0.03] border border-purple-400/25'
      } space-y-3.5`}
    >
      <div className="flex flex-wrap items-start justify-between gap-2.5">
        <div className="flex items-start gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-pink-500/20 border border-pink-400/35 flex items-center justify-center text-pink-300 shrink-0 mt-0.5">
            <Database className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h3 className="text-xs sm:text-sm font-semibold text-white">
              Connect Firebase Project (<span className="font-mono text-pink-300">{TARGET_PROJECT_ID}</span>)
            </h3>
            <p className="text-[11px] text-purple-200/65 mt-0.5 leading-relaxed">
              Current:{' '}
              <span className="font-mono text-white">{firebaseConfig.projectId}</span> · DB:{' '}
              <span className="font-mono text-white">
                {firebaseConfig.firestoreDatabaseId || '(default)'}
              </span>
            </p>
          </div>
        </div>

        <span
          className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border whitespace-nowrap ${
            isTargetConnected
              ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/35'
              : 'bg-amber-500/15 text-amber-200 border-amber-400/35'
          }`}
        >
          {isTargetConnected ? 'Connected' : 'Switch Needed'}
        </span>
      </div>

      <form onSubmit={handleApply} className="space-y-3" noValidate>
        <div>
          <label
            htmlFor={compact ? 'login-fb-config' : 'settings-fb-config'}
            className="block text-[11px] font-medium text-purple-200/80 mb-1"
          >
            Paste <span className="font-mono text-white">firebaseConfig</span> from Firebase Console
          </label>
          <textarea
            id={compact ? 'login-fb-config' : 'settings-fb-config'}
            rows={compact ? 5 : 6}
            value={rawConfig}
            onChange={(e) => setRawConfig(e.target.value)}
            placeholder={SAMPLE_PLACEHOLDER}
            spellCheck={false}
            className="w-full p-3 rounded-xl bg-[#0d0420] border border-purple-400/25 focus:border-pink-400 focus:outline-none text-[11px] font-mono text-purple-100 placeholder:text-purple-300/30 leading-relaxed"
          />
        </div>

        <div>
          <label
            htmlFor={compact ? 'login-fb-db' : 'settings-fb-db'}
            className="block text-[11px] font-medium text-purple-200/80 mb-1"
          >
            Firestore Database ID (usually <span className="font-mono text-white">(default)</span>)
          </label>
          <input
            id={compact ? 'login-fb-db' : 'settings-fb-db'}
            type="text"
            value={databaseId}
            onChange={(e) => setDatabaseId(e.target.value)}
            placeholder="(default)"
            className="w-full h-9 px-3 rounded-xl bg-[#0d0420] border border-purple-400/25 focus:border-pink-400 focus:outline-none text-xs font-mono text-white placeholder:text-purple-300/35"
          />
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-xl bg-rose-500/15 border border-rose-400/45 px-3 py-2 text-[11px] text-rose-100 flex items-start gap-2"
          >
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <span className="break-words">{error}</span>
          </div>
        )}

        {success && (
          <div
            role="status"
            className="rounded-xl bg-emerald-500/15 border border-emerald-400/45 px-3 py-2 text-[11px] text-emerald-100 flex items-start gap-2"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span>{success}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-end gap-2">
          {usingCustom && (
            <button
              type="button"
              onClick={handleReset}
              className="h-9 px-3 inline-flex items-center gap-1.5 rounded-xl bg-white/[0.06] hover:bg-white/12 border border-purple-400/25 text-xs font-medium text-purple-100 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Default
            </button>
          )}
          <button
            type="submit"
            className="h-9 px-4 nexo-btn-primary inline-flex items-center gap-1.5 rounded-xl text-xs font-semibold cursor-pointer"
          >
            <Check className="w-3.5 h-3.5" />
            Apply Firebase Config
          </button>
        </div>
      </form>
    </div>
  );
}
