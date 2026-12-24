import React, { useMemo, useState } from 'react';
import {
  Users,
  Radio,
  UserX,
  Smartphone,
  Plus,
  Download,
  Coins,
  Ban,
  ShieldCheck,
  Search,
} from 'lucide-react';
import type { PlatformUser, UserStatus } from '../types/admin';
import { AvatarBadge, EmptyCollectionState, KpiCard, Modal, StatusText } from '../components/SharedUI';
import { exportToCsv } from '../lib/dataService';

interface UsersViewProps {
  users: PlatformUser[];
  globalSearch: string;
  onCreateUser: (payload: Omit<PlatformUser, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  onUpdateUser: (id: string, patch: Partial<PlatformUser>) => Promise<void>;
  onAddCoinsModal: (user: PlatformUser) => void;
}

export function UsersView({
  users,
  globalSearch,
  onCreateUser,
  onUpdateUser,
  onAddCoinsModal,
}: UsersViewProps) {
  const [tab, setTab] = useState<'all' | UserStatus>('all');
  const [localSearch, setLocalSearch] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [displayName, setDisplayName] = useState('');
  const [handle, setHandle] = useState('');
  const [email, setEmail] = useState('');
  const [level, setLevel] = useState(5);
  const [coins, setCoins] = useState(5000);

  const onlineCount = users.filter((u) => u.online && u.status === 'active').length;
  const bannedCount = users.filter((u) => u.status === 'banned').length;
  const deviceBannedCount = users.filter((u) => u.status === 'device_banned').length;

  const filtered = useMemo(() => {
    const q = (localSearch || globalSearch).trim().toLowerCase();
    return users.filter((u) => {
      if (tab !== 'all' && u.status !== tab) return false;
      if (!q) return true;
      return (
        u.displayName.toLowerCase().includes(q) ||
        u.handle.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.userCode.toLowerCase().includes(q) ||
        u.deviceId.toLowerCase().includes(q)
      );
    });
  }, [users, tab, localSearch, globalSearch]);

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!displayName.trim() || !email.trim()) return;
    setSubmitting(true);
    try {
      const code = `NX${Math.floor(100000 + Math.random() * 899999)}`;
      const dvc = `DVC-${Math.random().toString(36).slice(2, 10).toUpperCase()}`;
      const palette = ['#ec4899', '#a855f7', '#8b5cf6', '#f43f8e', '#6366f1', '#10b981'];
      await onCreateUser({
        displayName: displayName.trim().slice(0, 60),
        handle: (handle.trim() || `@${displayName.trim().toLowerCase().replace(/\s+/g, '_')}`).slice(0, 40),
        email: email.trim().slice(0, 160),
        userCode: code,
        deviceId: dvc,
        level: Math.max(1, Math.min(500, Number(level) || 1)),
        coins: Math.max(0, Number(coins) || 0),
        playsToday: 0,
        viewsToday: 0,
        status: 'active',
        online: true,
        joinedDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        avatarColor: palette[Math.floor(Math.random() * palette.length)],
      });
      setDisplayName('');
      setHandle('');
      setEmail('');
      setLevel(5);
      setCoins(5000);
      setShowAdd(false);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <KpiCard label="Total Users" value={users.length.toLocaleString()} tone="pink" icon={<Users className="w-5 h-5" />} />
        <KpiCard label="Online Now" value={onlineCount.toLocaleString()} tone="violet" icon={<Radio className="w-5 h-5" />} />
        <KpiCard label="Banned IDs" value={bannedCount.toLocaleString()} tone="rose" icon={<UserX className="w-5 h-5" />} />
        <KpiCard label="Device Banned" value={deviceBannedCount.toLocaleString()} tone="gold" icon={<Smartphone className="w-5 h-5" />} />
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-white/[0.04] border border-purple-400/20">
          {([
            ['all', 'All'],
            ['active', 'Active'],
            ['banned', 'Banned'],
            ['device_banned', 'Device Banned'],
          ] as Array<['all' | UserStatus, string]>).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                tab === id ? 'nexo-btn-primary text-white' : 'text-purple-200/70 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-purple-300/60 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Filter name, email, device…"
              className="h-9 pl-8 pr-3 rounded-xl bg-white/[0.05] border border-purple-400/20 focus:border-pink-400/60 focus:outline-none text-xs text-white placeholder:text-purple-300/45 w-52"
            />
          </div>
          <button
            type="button"
            onClick={() =>
              exportToCsv(
                'nexo-users.csv',
                ['Name', 'Handle', 'Email', 'User ID', 'Device ID', 'Level', 'Coins', 'Status'],
                filtered.map((u) => [u.displayName, u.handle, u.email, u.userCode, u.deviceId, u.level, u.coins, u.status])
              )
            }
            className="h-9 inline-flex items-center gap-1.5 px-3.5 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-purple-400/20 text-xs font-medium text-purple-100 cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            Export
          </button>
          <button
            type="button"
            onClick={() => setShowAdd(true)}
            className="h-9 nexo-btn-primary inline-flex items-center gap-1.5 px-4 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            Add User
          </button>
        </div>
      </div>

      {users.length === 0 ? (
        <EmptyCollectionState
          title="No users recorded yet"
          description="Create your first NEXO Live user directly in Firestore."
          primaryLabel="Add User"
          onPrimary={() => setShowAdd(true)}
        />
      ) : (
        <div className="nexo-card rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-[11px] font-semibold text-purple-200/55 uppercase tracking-wider border-b border-white/[0.08]">
                  <th className="py-3.5 px-5">User</th>
                  <th className="py-3.5 px-3">Email</th>
                  <th className="py-3.5 px-3">User ID</th>
                  <th className="py-3.5 px-3">Device ID</th>
                  <th className="py-3.5 px-3">Level</th>
                  <th className="py-3.5 px-3">Coins</th>
                  <th className="py-3.5 px-3">Views Today</th>
                  <th className="py-3.5 px-3">Status</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-xs">
                {filtered.map((u) => (
                  <tr key={u.id} className="hover:bg-white/[0.03] transition-colors">
                    <td className="py-3 px-5">
                      <div className="flex items-center gap-2.5 min-w-[140px]">
                        <AvatarBadge name={u.displayName} color={u.avatarColor} size="sm" />
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-white truncate">{u.displayName}</p>
                          <p className="text-[11px] text-purple-200/55 truncate">{u.handle}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-purple-100/80 whitespace-nowrap">{u.email}</td>
                    <td className="py-3 px-3 font-mono text-purple-200/80 whitespace-nowrap">{u.userCode}</td>
                    <td className="py-3 px-3 font-mono text-purple-300/70 whitespace-nowrap">{u.deviceId}</td>
                    <td className="py-3 px-3">
                      <span className="inline-flex px-2 py-0.5 rounded-md bg-violet-500/20 border border-violet-400/30 font-semibold text-violet-200 tabular-nums whitespace-nowrap">
                        LV {u.level}
                      </span>
                    </td>
                    <td className="py-3 px-3 font-mono text-amber-300 tabular-nums whitespace-nowrap">
                      {u.coins.toLocaleString()}
                    </td>
                    <td className="py-3 px-3 font-mono text-purple-100 tabular-nums whitespace-nowrap">
                      {u.viewsToday >= 1000 ? `${(u.viewsToday / 1000).toFixed(1)}K` : u.viewsToday}
                    </td>
                    <td className="py-3 px-3">
                      <StatusText
                        label={u.status === 'device_banned' ? 'Device Banned' : u.status === 'banned' ? 'Banned' : 'Active'}
                        tone={u.status === 'active' ? 'success' : 'danger'}
                      />
                    </td>
                    <td className="py-3 px-5">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => onAddCoinsModal(u)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-pink-500/15 hover:bg-pink-500/25 border border-pink-400/35 text-pink-200 font-medium cursor-pointer whitespace-nowrap"
                        >
                          <Coins className="w-3 h-3" />
                          Add Coins
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            void onUpdateUser(u.id, {
                              status: u.status === 'banned' ? 'active' : 'banned',
                            })
                          }
                          className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border font-medium cursor-pointer whitespace-nowrap ${
                            u.status === 'banned'
                              ? 'bg-emerald-500/15 hover:bg-emerald-500/25 border-emerald-400/35 text-emerald-200'
                              : 'bg-rose-500/15 hover:bg-rose-500/25 border-rose-400/35 text-rose-200'
                          }`}
                        >
                          {u.status === 'banned' ? <ShieldCheck className="w-3 h-3" /> : <Ban className="w-3 h-3" />}
                          {u.status === 'banned' ? 'Unban' : 'ID Ban'}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            void onUpdateUser(u.id, {
                              status: u.status === 'device_banned' ? 'active' : 'device_banned',
                            })
                          }
                          className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border font-medium cursor-pointer whitespace-nowrap ${
                            u.status === 'device_banned'
                              ? 'bg-emerald-500/15 hover:bg-emerald-500/25 border-emerald-400/35 text-emerald-200'
                              : 'bg-white/[0.04] hover:bg-rose-500/20 border-purple-400/25 text-purple-200 hover:text-rose-200'
                          }`}
                        >
                          <Smartphone className="w-3 h-3" />
                          {u.status === 'device_banned' ? 'Unban Device' : 'Device Ban'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={9} className="py-10 text-center text-sm text-purple-200/60">
                      No users match the active filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="px-5 py-3 border-t border-white/[0.06] text-xs text-purple-200/60">
            Showing {filtered.length} of {users.length} users
          </div>
        </div>
      )}

      <Modal open={showAdd} title="Add New User" subtitle="Create a new NEXO Live platform user record." onClose={() => setShowAdd(false)}>
        <form onSubmit={handleAddSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-purple-200/80 mb-1.5">Display Name</label>
              <input
                required
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="e.g. Zara Khan"
                className="w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white focus:border-pink-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-purple-200/80 mb-1.5">Handle</label>
              <input
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                placeholder="@zara.live"
                className="w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white focus:border-pink-400 focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-purple-200/80 mb-1.5">Email Address</label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="zara.live@gmail.com"
              className="w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white focus:border-pink-400 focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-purple-200/80 mb-1.5">Initial Level</label>
              <input
                type="number"
                min={1}
                max={500}
                value={level}
                onChange={(e) => setLevel(Number(e.target.value))}
                className="w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white font-mono focus:border-pink-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-purple-200/80 mb-1.5">Starting Coins</label>
              <input
                type="number"
                min={0}
                value={coins}
                onChange={(e) => setCoins(Number(e.target.value))}
                className="w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white font-mono focus:border-pink-400 focus:outline-none"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setShowAdd(false)} className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-medium text-purple-100 cursor-pointer">
              Cancel
            </button>
            <button type="submit" disabled={submitting} className="nexo-btn-primary px-5 py-2 rounded-xl text-xs font-semibold cursor-pointer disabled:opacity-50">
              {submitting ? 'Saving…' : 'Create User'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
