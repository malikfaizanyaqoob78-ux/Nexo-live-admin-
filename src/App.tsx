import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { Coins, CheckCircle2, AlertCircle } from 'lucide-react';
import {
  auth,
  logoutAdmin,
  verifyAdminAccess,
} from './lib/firebase';
import {
  DEFAULT_SETTINGS,
  clearAllFirestoreData,
  createDocumentRecord,
  deleteDocumentRecord,
  fetchAllAdminData,
  logAdminActivity,
  markAllActivityRead,
  savePlatformSettings,
  subscribeAdminCollections,
  updateDocumentRecord,
} from './lib/dataService';
import type {
  AdminDataset,
  AdminRole,
  AdminSection,
  CoinSellerRecord,
  PlatformUser,
  ToastMessage,
} from './types/admin';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LoginView } from './components/LoginView';
import { AdminShell } from './components/AdminShell';
import { Modal } from './components/SharedUI';
import { DashboardView } from './views/DashboardView';
import { UsersView } from './views/UsersView';
import { HostsView } from './views/HostsView';
import { AgenciesView } from './views/AgenciesView';
import { CoinSellersView } from './views/CoinSellersView';
import { GiftsView } from './views/GiftsView';
import { CoinPackagesView } from './views/CoinPackagesView';
import { BannersView } from './views/BannersView';
import { ReportsView } from './views/ReportsView';
import { WithdrawView } from './views/WithdrawView';
import { SettingsView } from './views/SettingsView';

const EMPTY_DATASET: AdminDataset = {
  users: [],
  hosts: [],
  agencies: [],
  coinSellers: [],
  gifts: [],
  coinPackages: [],
  banners: [],
  reports: [],
  withdrawRequests: [],
  admins: [],
  activity: [],
  settings: DEFAULT_SETTINGS,
};

function NexoAdminApp() {
  const [authReady, setAuthReady] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [adminAllowed, setAdminAllowed] = useState(false);
  const [adminRole, setAdminRole] = useState<AdminRole>('admin');
  const [blockedReason, setBlockedReason] = useState<'unverified_email' | 'not_admin' | null>(null);

  const [section, setSection] = useState<AdminSection>('dashboard');
  const [globalSearch, setGlobalSearch] = useState('');
  const [data, setData] = useState<AdminDataset>(EMPTY_DATASET);
  const [loadingData, setLoadingData] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [resettingAll, setResettingAll] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Shared Add Coins modal state
  const [coinTarget, setCoinTarget] = useState<
    | { kind: 'user'; record: PlatformUser }
    | { kind: 'seller'; record: CoinSellerRecord }
    | null
  >(null);
  const [coinAmount, setCoinAmount] = useState(1000);
  const [savingCoins, setSavingCoins] = useState(false);

  const pushToast = useCallback((text: string, tone: ToastMessage['tone'] = 'success') => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev.slice(-3), { id, text, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  const loadDataset = useCallback(
    async (isManualRefresh = false) => {
      if (isManualRefresh) setRefreshing(true);
      else setLoadingData(true);
      try {
        const result = await fetchAllAdminData();
        setData(result);
        if (isManualRefresh) pushToast('Synced latest data from Firestore.');
      } catch (err) {
        console.error(err);
        pushToast('Could not load data. Verify Firestore rules are deployed.', 'error');
      } finally {
        setLoadingData(false);
        setRefreshing(false);
      }
    },
    [pushToast]
  );

  const evaluateUser = useCallback(async (user: User | null) => {
    if (!user) {
      setCurrentUser(null);
      setAdminAllowed(false);
      setBlockedReason(null);
      setData(EMPTY_DATASET);
      setAuthReady(true);
      return;
    }

    setCurrentUser(user);
    const check = await verifyAdminAccess(user);
    if (check.allowed) {
      setAdminAllowed(true);
      setAdminRole(check.role);
      setBlockedReason(null);
    } else {
      setAdminAllowed(false);
      setBlockedReason(check.reason);
      setData(EMPTY_DATASET);
    }
    setAuthReady(true);
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      void evaluateUser(user);
    });
    return unsub;
  }, [evaluateUser]);

  useEffect(() => {
    if (!authReady || !adminAllowed || !currentUser) return;
    setLoadingData(true);
    const unsub = subscribeAdminCollections(
      (patch) => {
        setData((prev) => ({ ...prev, ...patch }));
        setLoadingData(false);
      },
      (err) => {
        console.error(err);
        setLoadingData(false);
        pushToast('Live sync error. Verify Firestore rules are deployed.', 'error');
      }
    );
    return () => unsub();
  }, [authReady, adminAllowed, currentUser, pushToast]);

  const handleRecheckVerification = async () => {
    if (!auth.currentUser) return;
    await auth.currentUser.reload();
    await evaluateUser(auth.currentUser);
  };

  const handleResetAllData = async () => {
    setResettingAll(true);
    try {
      const removed = await clearAllFirestoreData();
      setData(EMPTY_DATASET);
      pushToast(`Cleared ${removed} record(s). Everything is now 0.`);
    } catch (err) {
      console.error(err);
      pushToast('Failed to clear Firestore data. Check permissions.', 'error');
    } finally {
      setResettingAll(false);
    }
  };

  const pendingCounts = useMemo(
    () => ({
      hosts: data.hosts.filter((h) => h.status === 'pending').length,
      agencies: data.agencies.filter((a) => a.status === 'pending').length,
      reports: data.reports.filter((r) => r.status === 'pending').length,
      withdraw: data.withdrawRequests.filter((w) => w.status === 'pending').length,
    }),
    [data.hosts, data.agencies, data.reports, data.withdrawRequests]
  );

  const totalRevenueUsd = useMemo(() => {
    const fromPkgs = data.coinPackages.reduce(
      (sum, p) => sum + (Number(p.salesCount) || 0) * (Number(p.priceUsd) || 0),
      0
    );
    const fromHosts = data.hosts.reduce((sum, h) => sum + (Number(h.earnings) || 0), 0);
    return Math.round(fromPkgs + fromHosts);
  }, [data.coinPackages, data.hosts]);

  const totalCoinsPool = useMemo(() => {
    const userCoins = data.users.reduce((sum, u) => sum + (Number(u.coins) || 0), 0);
    const sellerCoins = data.coinSellers.reduce((sum, s) => sum + (Number(s.coinsBalance) || 0), 0);
    return userCoins + sellerCoins;
  }, [data.users, data.coinSellers]);

  const handleConfirmAddCoins = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!coinTarget) return;
    const delta = Math.max(1, Math.floor(Number(coinAmount) || 0));
    setSavingCoins(true);
    try {
      if (coinTarget.kind === 'user') {
        const nextCoins = (coinTarget.record.coins || 0) + delta;
        await updateDocumentRecord('users', coinTarget.record.id, { coins: nextCoins });
        setData((prev) => ({
          ...prev,
          users: prev.users.map((u) =>
            u.id === coinTarget.record.id ? { ...u, coins: nextCoins } : u
          ),
        }));
        pushToast(`Added ${delta.toLocaleString()} coins to ${coinTarget.record.displayName}.`);
      } else {
        const nextBalance = (coinTarget.record.coinsBalance || 0) + delta;
        await updateDocumentRecord('coinSellers', coinTarget.record.id, { coinsBalance: nextBalance });
        setData((prev) => ({
          ...prev,
          coinSellers: prev.coinSellers.map((s) =>
            s.id === coinTarget.record.id ? { ...s, coinsBalance: nextBalance } : s
          ),
        }));
        pushToast(`Added ${delta.toLocaleString()} coins to seller ${coinTarget.record.name}.`);
      }
      setCoinTarget(null);
    } finally {
      setSavingCoins(false);
    }
  };

  if (!authReady) {
    return (
      <div className="min-h-screen nexo-login-bg flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-full border-2 border-pink-500/30 border-t-pink-400 animate-spin" />
          <p className="text-xs text-purple-200/70">Checking admin session…</p>
        </div>
      </div>
    );
  }

  if (!currentUser || !adminAllowed) {
    return (
      <LoginView
        blockedUser={currentUser && !adminAllowed ? currentUser : null}
        blockedReason={blockedReason}
        onRecheckVerification={handleRecheckVerification}
      />
    );
  }

  return (
    <>
      <AdminShell
        activeSection={section}
        onSelectSection={setSection}
        user={currentUser}
        role={adminRole}
        globalSearch={globalSearch}
        onGlobalSearchChange={setGlobalSearch}
        activity={data.activity}
        onMarkAllRead={() => {
          void markAllActivityRead(data.activity).then(() => {
            setData((prev) => ({
              ...prev,
              activity: prev.activity.map((a) => ({ ...a, read: true })),
            }));
          });
        }}
        onRefresh={() => void loadDataset(true)}
        refreshing={refreshing}
        onLogout={() => void logoutAdmin()}
        pendingCounts={pendingCounts}
        maintenanceMode={data.settings.maintenanceMode}
      >
        {loadingData ? (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="nexo-card rounded-2xl h-32 animate-pulse opacity-60" />
              ))}
            </div>
            <div className="nexo-card rounded-2xl h-80 animate-pulse opacity-50" />
          </div>
        ) : (
          <>
            {section === 'dashboard' && (
              <DashboardView
                users={data.users}
                hosts={data.hosts}
                totalRevenueUsd={totalRevenueUsd}
                totalCoinsPool={totalCoinsPool}
                globalSearch={globalSearch}
                onNavigate={setSection}
                onOpenAddUser={() => setSection('users')}
                onAddCoins={(u) => {
                  setCoinAmount(1000);
                  setCoinTarget({ kind: 'user', record: u });
                }}
                onToggleUserBan={(u) => {
                  const nextStatus = u.status === 'active' ? 'banned' : 'active';
                  void updateDocumentRecord('users', u.id, { status: nextStatus }).then(() => {
                    setData((prev) => ({
                      ...prev,
                      users: prev.users.map((x) => (x.id === u.id ? { ...x, status: nextStatus } : x)),
                    }));
                    pushToast(`${u.displayName} marked as ${nextStatus}.`);
                  });
                }}
              />
            )}

            {section === 'users' && (
              <UsersView
                users={data.users}
                globalSearch={globalSearch}
                onCreateUser={async (payload) => {
                  const id = await createDocumentRecord('users', payload, 'usr');
                  setData((prev) => ({ ...prev, users: [{ id, ...payload }, ...prev.users] }));
                  pushToast(`User ${payload.displayName} created.`);
                  void logAdminActivity('User created', `Added ${payload.displayName} (${payload.email}).`, 'users').then((act) =>
                    setData((prev) => ({ ...prev, activity: [act, ...prev.activity] }))
                  );
                }}
                onUpdateUser={async (id, patch) => {
                  await updateDocumentRecord('users', id, patch);
                  setData((prev) => ({
                    ...prev,
                    users: prev.users.map((u) => (u.id === id ? { ...u, ...patch } : u)),
                  }));
                  pushToast('User updated.');
                }}
                onAddCoinsModal={(u) => {
                  setCoinAmount(1000);
                  setCoinTarget({ kind: 'user', record: u });
                }}
              />
            )}

            {section === 'hosts' && (
              <HostsView
                hosts={data.hosts}
                globalSearch={globalSearch}
                onCreateHost={async (payload) => {
                  const id = await createDocumentRecord('hosts', payload, 'hst');
                  setData((prev) => ({ ...prev, hosts: [{ id, ...payload }, ...prev.hosts] }));
                  pushToast(`Host ${payload.name} added.`);
                }}
                onUpdateHost={async (id, patch) => {
                  await updateDocumentRecord('hosts', id, patch);
                  setData((prev) => ({
                    ...prev,
                    hosts: prev.hosts.map((h) => (h.id === id ? { ...h, ...patch } : h)),
                  }));
                  pushToast(`Host status updated.`);
                }}
              />
            )}

            {section === 'agencies' && (
              <AgenciesView
                agencies={data.agencies}
                globalSearch={globalSearch}
                onCreateAgency={async (payload) => {
                  const id = await createDocumentRecord('agencies', payload, 'ag');
                  setData((prev) => ({ ...prev, agencies: [{ id, ...payload }, ...prev.agencies] }));
                  pushToast(`Agency ${payload.name} created.`);
                }}
                onUpdateAgency={async (id, patch) => {
                  await updateDocumentRecord('agencies', id, patch);
                  setData((prev) => ({
                    ...prev,
                    agencies: prev.agencies.map((a) => (a.id === id ? { ...a, ...patch } : a)),
                  }));
                  pushToast('Agency updated.');
                }}
              />
            )}

            {section === 'coinSellers' && (
              <CoinSellersView
                sellers={data.coinSellers}
                globalSearch={globalSearch}
                onCreateSeller={async (payload) => {
                  const id = await createDocumentRecord('coinSellers', payload, 'cs');
                  setData((prev) => ({
                    ...prev,
                    coinSellers: [{ id, ...payload }, ...prev.coinSellers],
                  }));
                  pushToast(`Coin seller ${payload.name} added.`);
                }}
                onUpdateSeller={async (id, patch) => {
                  await updateDocumentRecord('coinSellers', id, patch);
                  setData((prev) => ({
                    ...prev,
                    coinSellers: prev.coinSellers.map((s) => (s.id === id ? { ...s, ...patch } : s)),
                  }));
                  pushToast('Seller updated.');
                }}
                onAddSellerCoins={(s) => {
                  setCoinAmount(50000);
                  setCoinTarget({ kind: 'seller', record: s });
                }}
              />
            )}

            {section === 'gifts' && (
              <GiftsView
                gifts={data.gifts}
                globalSearch={globalSearch}
                onCreateGift={async (payload) => {
                  try {
                    const id = await createDocumentRecord('gifts', payload, 'gift');
                    setData((prev) => ({ ...prev, gifts: [{ id, ...payload }, ...prev.gifts] }));
                    pushToast(`Gift "${payload.name}" saved.`);
                  } catch (err) {
                    const msg = err instanceof Error ? err.message : 'Failed to save gift.';
                    let friendly = msg;
                    try {
                      const parsed = JSON.parse(msg);
                      if (parsed?.error) friendly = parsed.error;
                    } catch {
                      // plain message
                    }
                    pushToast(`Could not save gift: ${friendly}`, 'error');
                    throw err;
                  }
                }}
                onUpdateGift={async (id, patch) => {
                  try {
                    await updateDocumentRecord('gifts', id, patch);
                    setData((prev) => ({
                      ...prev,
                      gifts: prev.gifts.map((g) => (g.id === id ? { ...g, ...patch } : g)),
                    }));
                    pushToast('Gift updated.');
                  } catch (err) {
                    const msg = err instanceof Error ? err.message : 'Failed to update gift.';
                    let friendly = msg;
                    try {
                      const parsed = JSON.parse(msg);
                      if (parsed?.error) friendly = parsed.error;
                    } catch {
                      // plain message
                    }
                    pushToast(`Could not update gift: ${friendly}`, 'error');
                    throw err;
                  }
                }}
                onDeleteGift={async (id) => {
                  try {
                    await deleteDocumentRecord('gifts', id);
                    setData((prev) => ({ ...prev, gifts: prev.gifts.filter((g) => g.id !== id) }));
                    pushToast('Gift deleted.');
                  } catch (err) {
                    const msg = err instanceof Error ? err.message : 'Failed to delete gift.';
                    let friendly = msg;
                    try {
                      const parsed = JSON.parse(msg);
                      if (parsed?.error) friendly = parsed.error;
                    } catch {
                      // plain message
                    }
                    pushToast(`Could not delete gift: ${friendly}`, 'error');
                    throw err;
                  }
                }}
              />
            )}

            {section === 'coinPackages' && (
              <CoinPackagesView
                packages={data.coinPackages}
                onCreatePackage={async (payload) => {
                  const id = await createDocumentRecord('coinPackages', payload, 'pkg');
                  setData((prev) => ({
                    ...prev,
                    coinPackages: [...prev.coinPackages, { id, ...payload }],
                  }));
                  pushToast(`Package "${payload.badgeLabel}" added.`);
                }}
                onUpdatePackage={async (id, patch) => {
                  await updateDocumentRecord('coinPackages', id, patch);
                  setData((prev) => ({
                    ...prev,
                    coinPackages: prev.coinPackages.map((p) => (p.id === id ? { ...p, ...patch } : p)),
                  }));
                  pushToast('Package updated.');
                }}
                onDeletePackage={async (id) => {
                  await deleteDocumentRecord('coinPackages', id);
                  setData((prev) => ({
                    ...prev,
                    coinPackages: prev.coinPackages.filter((p) => p.id !== id),
                  }));
                  pushToast('Package deleted.');
                }}
              />
            )}

            {section === 'banners' && (
              <BannersView
                banners={data.banners}
                globalSearch={globalSearch}
                onCreateBanner={async (payload) => {
                  const id = await createDocumentRecord('banners', payload, 'bnr');
                  setData((prev) => ({ ...prev, banners: [{ id, ...payload }, ...prev.banners] }));
                  pushToast(`Banner "${payload.title}" created.`);
                }}
                onUpdateBanner={async (id, patch) => {
                  await updateDocumentRecord('banners', id, patch);
                  setData((prev) => ({
                    ...prev,
                    banners: prev.banners.map((b) => (b.id === id ? { ...b, ...patch } : b)),
                  }));
                  pushToast('Banner updated.');
                }}
                onDeleteBanner={async (id) => {
                  await deleteDocumentRecord('banners', id);
                  setData((prev) => ({ ...prev, banners: prev.banners.filter((b) => b.id !== id) }));
                  pushToast('Banner deleted.');
                }}
              />
            )}

            {section === 'reports' && (
              <ReportsView
                reports={data.reports}
                globalSearch={globalSearch}
                onUpdateReport={async (id, patch) => {
                  await updateDocumentRecord('reports', id, patch);
                  setData((prev) => ({
                    ...prev,
                    reports: prev.reports.map((r) => (r.id === id ? { ...r, ...patch } : r)),
                  }));
                  pushToast('Report updated.');
                }}
              />
            )}

            {section === 'withdraw' && (
              <WithdrawView
                requests={data.withdrawRequests}
                globalSearch={globalSearch}
                onUpdateRequest={async (id, patch) => {
                  await updateDocumentRecord('withdrawRequests', id, patch);
                  setData((prev) => ({
                    ...prev,
                    withdrawRequests: prev.withdrawRequests.map((w) =>
                      w.id === id ? { ...w, ...patch } : w
                    ),
                  }));
                  pushToast(
                    patch.kycStatus
                      ? `KYC marked ${patch.kycStatus}.`
                      : `Withdrawal marked ${patch.status}.`
                  );
                }}
              />
            )}

            {section === 'settings' && (
              <SettingsView
                settings={data.settings}
                onSaveSettings={async (next) => {
                  await savePlatformSettings(next);
                  setData((prev) => ({
                    ...prev,
                    settings: { ...next, updatedBy: currentUser.email || next.updatedBy },
                  }));
                  pushToast('Platform settings saved to Firestore.');
                }}
                onResetAllData={handleResetAllData}
                resettingAll={resettingAll}
              />
            )}
          </>
        )}
      </AdminShell>

      {/* Shared Add Coins Modal */}
      <Modal
        open={Boolean(coinTarget)}
        title={
          coinTarget?.kind === 'user'
            ? `Add Coins to ${coinTarget.record.displayName}`
            : coinTarget?.kind === 'seller'
            ? `Add Coins to ${coinTarget.record.name}`
            : 'Add Coins'
        }
        onClose={() => setCoinTarget(null)}
      >
        <form onSubmit={handleConfirmAddCoins} className="space-y-4">
          <div className="flex items-center gap-2 text-xs text-purple-200/75">
            <Coins className="w-4 h-4 text-amber-400" />
            <span>
              Current Balance:{' '}
              <strong className="font-mono text-amber-300">
                {(coinTarget?.kind === 'user'
                  ? coinTarget.record.coins
                  : coinTarget?.record.coinsBalance || 0
                ).toLocaleString()}
              </strong>{' '}
              coins
            </span>
          </div>
          <div>
            <label className="block text-xs font-medium text-purple-200/80 mb-1.5">Amount to Add</label>
            <input
              type="number"
              min={1}
              required
              value={coinAmount}
              onChange={(e) => setCoinAmount(Number(e.target.value))}
              className="w-full h-11 px-3.5 rounded-xl bg-white/[0.05] border border-purple-400/30 text-base text-amber-300 font-mono focus:border-pink-400 focus:outline-none"
            />
            <div className="mt-2.5 flex flex-wrap gap-2">
              {[500, 1000, 5000, 10000, 50000].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setCoinAmount(preset)}
                  className="px-2.5 py-1 rounded-lg bg-white/[0.06] hover:bg-white/12 border border-purple-400/20 text-[11px] font-mono text-purple-100 cursor-pointer"
                >
                  +{preset.toLocaleString()}
                </button>
              ))}
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setCoinTarget(null)}
              className="px-4 py-2 rounded-xl bg-white/5 text-xs text-purple-100 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={savingCoins}
              className="nexo-btn-primary px-5 py-2 rounded-xl text-xs font-semibold cursor-pointer disabled:opacity-50"
            >
              {savingCoins ? 'Updating…' : 'Confirm Add Coins'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Toast stack */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-xs w-full pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`pointer-events-auto rounded-xl px-4 py-3 text-xs font-medium flex items-center gap-2.5 shadow-xl border backdrop-blur-md ${
              t.tone === 'error'
                ? 'bg-rose-950/90 border-rose-400/45 text-rose-100'
                : 'bg-[#1f0d3f]/95 border-pink-400/40 text-white'
            }`}
          >
            {t.tone === 'error' ? (
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            )}
            <span>{t.text}</span>
          </div>
        ))}
      </div>
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <NexoAdminApp />
    </ErrorBoundary>
  );
}
