import React, { useEffect, useState } from 'react';
import {
  Sliders,
  Wrench,
  AlertTriangle,
  Check,
  ShieldCheck,
  ExternalLink,
  Trash2,
  Copy,
  Radio,
} from 'lucide-react';
import type { PlatformSettings } from '../types/admin';
import { Modal, ToggleSwitch } from '../components/SharedUI';
import { FirebaseConfigPanel } from '../components/FirebaseConfigPanel';
import { BOOTSTRAP_SUPER_ADMIN_EMAIL, firebaseConfig } from '../lib/firebase';

interface SettingsViewProps {
  settings: PlatformSettings;
  onSaveSettings: (next: PlatformSettings) => Promise<void>;
  onResetAllData: () => Promise<void>;
  resettingAll: boolean;
}

export function SettingsView({
  settings,
  onSaveSettings,
  onResetAllData,
  resettingAll,
}: SettingsViewProps) {
  const [form, setForm] = useState<PlatformSettings>(settings);
  const [saving, setSaving] = useState(false);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSaveSettings(form);
    } finally {
      setSaving(false);
    }
  };

  const handleToggleMaintenance = async (next: boolean) => {
    const updated = { ...form, maintenanceMode: next };
    setForm(updated);
    await onSaveSettings(updated);
  };

  const copyValue = async (key: string, val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const authConsoleUrl = `https://console.firebase.google.com/project/${firebaseConfig.projectId}/authentication/providers`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* Left: General Settings Form */}
        <form onSubmit={handleSave} className="xl:col-span-7 nexo-card rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center text-white shrink-0">
                <Sliders className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-semibold font-display text-white">General Settings</h2>
                <p className="text-xs text-purple-200/60">Configure the core information for your platform.</p>
              </div>
            </div>
            <span className="text-[11px] font-medium text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-1 rounded-full whitespace-nowrap">
              Firestore Synced
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-purple-200/80 mb-1.5">App Name</label>
              <input
                required
                maxLength={30}
                value={form.appName}
                onChange={(e) => setForm({ ...form, appName: e.target.value })}
                className="w-full h-10 px-3.5 rounded-xl bg-white/[0.05] border border-purple-400/30 focus:border-pink-400 focus:outline-none text-sm text-white"
              />
              <p className="text-[11px] text-purple-200/50 mt-1">Shown across the admin panel and app ({form.appName.length}/30).</p>
            </div>

            <div>
              <label className="block text-xs font-medium text-purple-200/80 mb-1.5">Admin Email</label>
              <input
                required
                type="email"
                value={form.adminEmail}
                onChange={(e) => setForm({ ...form, adminEmail: e.target.value })}
                className="w-full h-10 px-3.5 rounded-xl bg-white/[0.05] border border-purple-400/30 focus:border-pink-400 focus:outline-none text-sm text-white"
              />
              <p className="text-[11px] text-purple-200/50 mt-1">Used for system alerts and primary admin contact.</p>
            </div>

            <div>
              <label className="block text-xs font-medium text-purple-200/80 mb-1.5">Coin Rate (Coins per 1 USD)</label>
              <input
                required
                type="number"
                min={1}
                max={100000}
                value={form.coinRatePerUsd}
                onChange={(e) => setForm({ ...form, coinRatePerUsd: Number(e.target.value) })}
                className="w-full h-10 px-3.5 rounded-xl bg-white/[0.05] border border-purple-400/30 focus:border-pink-400 focus:outline-none text-sm text-amber-300 font-mono"
              />
              <p className="text-[11px] text-purple-200/50 mt-1">1 USD = {form.coinRatePerUsd} Coins</p>
            </div>

            <div>
              <label className="block text-xs font-medium text-purple-200/80 mb-1.5">Withdraw Minimum (USD)</label>
              <input
                required
                type="number"
                min={1}
                max={10000}
                value={form.withdrawMinimumUsd}
                onChange={(e) => setForm({ ...form, withdrawMinimumUsd: Number(e.target.value) })}
                className="w-full h-10 px-3.5 rounded-xl bg-white/[0.05] border border-purple-400/30 focus:border-pink-400 focus:outline-none text-sm text-white font-mono"
              />
              <p className="text-[11px] text-purple-200/50 mt-1">Minimum payout amount allowed.</p>
            </div>

            <div>
              <label className="block text-xs font-medium text-purple-200/80 mb-1.5">Support Email</label>
              <input
                required
                type="email"
                value={form.supportEmail}
                onChange={(e) => setForm({ ...form, supportEmail: e.target.value })}
                className="w-full h-10 px-3.5 rounded-xl bg-white/[0.05] border border-purple-400/30 focus:border-pink-400 focus:outline-none text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-purple-200/80 mb-1.5">App Timezone</label>
              <select
                value={form.timezone}
                onChange={(e) => setForm({ ...form, timezone: e.target.value })}
                className="w-full h-10 px-3.5 rounded-xl bg-[#1a0b36] border border-purple-400/30 focus:border-pink-400 focus:outline-none text-sm text-white"
              >
                <option value="UTC +05:00 (PKT)">UTC +05:00 (PKT)</option>
                <option value="UTC +05:30 (IST)">UTC +05:30 (IST)</option>
                <option value="UTC +00:00 (GMT)">UTC +00:00 (GMT)</option>
                <option value="UTC +04:00 (GST)">UTC +04:00 (GST)</option>
                <option value="UTC -05:00 (EST)">UTC -05:00 (EST)</option>
              </select>
            </div>
          </div>

          <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
            <p className="text-[11px] text-purple-200/55">
              Last updated by <span className="text-purple-100">{settings.updatedBy}</span>
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setForm(settings)}
                className="h-9 px-4 rounded-xl bg-white/[0.06] hover:bg-white/12 border border-purple-400/20 text-xs font-medium text-purple-100 cursor-pointer"
              >
                Reset Form
              </button>
              <button
                type="submit"
                disabled={saving}
                className="h-9 nexo-btn-primary inline-flex items-center gap-1.5 px-5 rounded-xl text-xs font-semibold cursor-pointer disabled:opacity-50"
              >
                <Check className="w-3.5 h-3.5" />
                {saving ? 'Saving…' : 'Save Changes'}
              </button>
            </div>
          </div>
        </form>

        {/* Right: Maintenance Mode + Reset All Data to 0 */}
        <div className="xl:col-span-5 space-y-5">
          <section className="nexo-card rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-fuchsia-500 to-violet-600 flex items-center justify-center text-white shrink-0">
                  <Wrench className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-semibold font-display text-white">Maintenance Mode</h2>
                  <p className="text-xs text-purple-200/60">Temporarily pause user access.</p>
                </div>
              </div>
              <ToggleSwitch
                checked={form.maintenanceMode}
                onChange={(next) => void handleToggleMaintenance(next)}
                label="Toggle Maintenance Mode"
              />
            </div>

            <div className="rounded-xl p-4 bg-white/[0.04] border border-purple-400/20 flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-white">
                  {form.maintenanceMode ? 'App is under maintenance' : 'Platform is live'}
                </p>
                <p className="text-xs text-purple-200/65 mt-0.5">
                  {form.maintenanceMode
                    ? 'Only authorized admins can sign in.'
                    : 'All live streams and user features are active.'}
                </p>
              </div>
              <span
                className={`px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase shrink-0 ${
                  form.maintenanceMode
                    ? 'bg-amber-500/20 text-amber-200 border border-amber-400/40'
                    : 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/40'
                }`}
              >
                {form.maintenanceMode ? 'PAUSED' : 'LIVE'}
              </span>
            </div>

            <div className="flex items-center justify-between text-xs pt-1">
              <span className="text-purple-200/75">Show maintenance notice banner</span>
              <ToggleSwitch
                checked={form.showMaintenanceNotice}
                onChange={(next) => setForm({ ...form, showMaintenanceNotice: next })}
                label="Show maintenance notice"
              />
            </div>
          </section>

          <section className="nexo-card rounded-2xl p-5 border-rose-500/35 space-y-3">
            <div className="flex items-center gap-2.5 text-rose-300 font-semibold text-sm">
              <AlertTriangle className="w-4 h-4" />
              Reset All Data to 0
            </div>
            <p className="text-xs text-purple-200/70">
              Permanently delete all stored records (users, hosts, agencies, coin sellers, gifts, packages, banners, reports, withdraws, activity) so every counter starts clean at 0.
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setConfirmResetOpen(true)}
                disabled={resettingAll}
                className="h-9 px-3.5 inline-flex items-center gap-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/40 text-xs font-semibold text-rose-100 cursor-pointer disabled:opacity-50"
              >
                <Trash2 className="w-3.5 h-3.5" />
                {resettingAll ? 'Clearing…' : 'Clear All Firestore Data'}
              </button>
              <a
                href={authConsoleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 px-3.5 inline-flex items-center gap-1.5 rounded-xl bg-white/[0.06] hover:bg-white/12 border border-purple-400/25 text-xs font-medium text-purple-100"
              >
                Firebase Auth Console
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </section>
        </div>
      </div>

      {/* Live App Connection Details */}
      <section className="nexo-card rounded-2xl p-5 sm:p-6 space-y-4 border-pink-400/30">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-300 shrink-0">
              <Radio className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-semibold font-display text-white">Connect Your Mobile / Client App</h2>
              <p className="text-xs text-purple-200/65">
                Connect your app to the same Firebase project and database ID below. Active gifts, coin packages, and banners uploaded here sync instantly.
              </p>
            </div>
          </div>
          <span className="text-[11px] font-medium text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-1 rounded-full whitespace-nowrap">
            Real-Time Sync Live
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[
            { key: 'project', label: 'Firebase Project ID', value: firebaseConfig.projectId },
            { key: 'database', label: 'Firestore Database ID', value: firebaseConfig.firestoreDatabaseId || '(default)' },
          ].map((item) => (
            <div
              key={item.key}
              className="rounded-xl p-3.5 bg-white/[0.04] border border-purple-400/20 flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <p className="text-[11px] text-purple-200/60">{item.label}</p>
                <p className="text-xs font-mono text-white mt-0.5 truncate">{item.value}</p>
              </div>
              <button
                type="button"
                onClick={() => void copyValue(item.key, item.value)}
                className="h-8 px-2.5 inline-flex items-center gap-1 rounded-lg bg-white/[0.06] hover:bg-white/12 border border-purple-400/25 text-[11px] font-medium text-purple-100 cursor-pointer shrink-0"
              >
                {copiedKey === item.key ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                {copiedKey === item.key ? 'Copied' : 'Copy'}
              </button>
            </div>
          ))}
        </div>

        <FirebaseConfigPanel />

        <div className="rounded-xl p-4 bg-[#100622] border border-purple-400/20 text-xs space-y-1.5">
          <p className="font-semibold text-pink-200">Public Read Collections (Active items sync live to your app):</p>
          <p className="font-mono text-[11px] text-purple-100/85">• gifts — query where(&quot;active&quot;, &quot;==&quot;, true)</p>
          <p className="font-mono text-[11px] text-purple-100/85">• coinPackages — query where(&quot;active&quot;, &quot;==&quot;, true)</p>
          <p className="font-mono text-[11px] text-purple-100/85">• banners — query where(&quot;active&quot;, &quot;==&quot;, true)</p>
        </div>
      </section>

      {/* Authorized Super Admin Lock */}
      <section className="nexo-card rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-violet-500/20 border border-violet-400/30 flex items-center justify-center text-violet-200 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-semibold font-display text-white">Sole Authorized Super Admin</h2>
              <p className="text-xs text-purple-200/60">
                Access to NEXO Live Admin Panel and all writes are strictly restricted to one verified account.
              </p>
            </div>
          </div>
          <span className="text-[11px] font-medium text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-1 rounded-full whitespace-nowrap">
            Single-Admin Lock
          </span>
        </div>

        <div className="rounded-xl p-4 bg-white/[0.04] border border-pink-400/30 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-white font-mono">{BOOTSTRAP_SUPER_ADMIN_EMAIL}</p>
            <p className="text-xs text-purple-200/65 mt-0.5">
              Role: Super Admin · Verified Email Required · All other accounts cannot write or view admin data.
            </p>
          </div>
          <a
            href={authConsoleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="h-8 px-3 inline-flex items-center gap-1.5 rounded-lg bg-white/[0.06] hover:bg-white/12 border border-purple-400/25 text-xs font-medium text-purple-100 whitespace-nowrap"
          >
            Manage Password in Firebase
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      <Modal
        open={confirmResetOpen}
        title="Reset All Data to 0?"
        subtitle="This will permanently delete all documents across your NEXO Live collections in Firestore."
        onClose={() => setConfirmResetOpen(false)}
      >
        <div className="space-y-4">
          <p className="text-xs text-purple-100/80 leading-relaxed">
            Every user, host, agency, coin seller, gift, coin package, banner, report, withdrawal request, and notification in Firestore will be deleted so everything starts cleanly at <strong>0</strong>. Your admin login will remain intact.
          </p>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setConfirmResetOpen(false)}
              className="h-9 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-purple-100 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={resettingAll}
              onClick={async () => {
                await onResetAllData();
                setConfirmResetOpen(false);
              }}
              className="h-9 px-4 rounded-xl bg-rose-600 hover:bg-rose-500 text-xs font-semibold text-white cursor-pointer disabled:opacity-50"
            >
              {resettingAll ? 'Deleting…' : 'Yes, Reset Everything to 0'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
