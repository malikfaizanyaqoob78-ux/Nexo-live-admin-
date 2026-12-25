import React, { useMemo, useState } from 'react';
import {
  Users,
  Gift,
  Video,
  DollarSign,
  Coins,
  Plus,
  Ban,
  CheckCircle2,
  ArrowRight,
  Radio,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import type { AdminSection, HostRecord, PlatformUser } from '../types/admin';
import { AvatarBadge, EmptyCollectionState, KpiCard, StatusText } from '../components/SharedUI';

type RangeKey = '7D' | '30D' | '90D' | '12M';

interface DashboardViewProps {
  users: PlatformUser[];
  hosts: HostRecord[];
  giftsCount: number;
  totalRevenueUsd: number;
  totalCoinsPool: number;
  globalSearch: string;
  onNavigate: (section: AdminSection) => void;
  onOpenAddUser: () => void;
  onAddCoins: (user: PlatformUser) => void;
  onToggleUserBan: (user: PlatformUser) => void;
}

export function DashboardView({
  users,
  hosts,
  giftsCount,
  totalRevenueUsd,
  totalCoinsPool,
  globalSearch,
  onNavigate,
  onOpenAddUser,
  onAddCoins,
  onToggleUserBan,
}: DashboardViewProps) {
  const [range, setRange] = useState<RangeKey>('30D');

  const liveHosts = useMemo(() => hosts.filter((h) => h.isLive), [hosts]);
  const offlineHosts = Math.max(0, hosts.length - liveHosts.length);
  const totalWatching = useMemo(
    () => liveHosts.reduce((sum, h) => sum + (Number(h.watching) || 0), 0),
    [liveHosts]
  );

  const filteredUsers = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    const list = q
      ? users.filter(
          (u) =>
            u.displayName.toLowerCase().includes(q) ||
            u.handle.toLowerCase().includes(q) ||
            u.email.toLowerCase().includes(q) ||
            u.userCode.toLowerCase().includes(q)
        )
      : users;
    return list.slice(0, 6);
  }, [users, globalSearch]);

  // Real-only chart series: strictly 0 when there is no Firestore revenue yet.
  const chartData = useMemo(() => {
    const labels: Record<RangeKey, string[]> = {
      '7D': ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      '30D': ['W1', 'W2', 'W3', 'W4'],
      '90D': ['M1', 'M2', 'M3'],
      '12M': ['Q1', 'Q2', 'Q3', 'Q4'],
    };
    const pts = labels[range];
    return pts.map((label, idx) => ({
      label,
      value: idx === pts.length - 1 ? totalRevenueUsd : 0,
    }));
  }, [range, totalRevenueUsd]);

  const hasActivity = liveHosts.length > 0 || offlineHosts > 0;
  const donutData = hasActivity
    ? [
        { name: 'Live Rooms', value: liveHosts.length, color: '#ec4899' },
        { name: 'Offline Hosts', value: offlineHosts, color: '#4c1d95' },
      ].filter((d) => d.value > 0)
    : [{ name: 'No Data', value: 1, color: '#2b1457' }];

  return (
    <div className="space-y-6">
      {/* Real KPI row (strictly starts at 0 when Firestore is empty) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        <KpiCard
          label="Total Users"
          value={users.length.toLocaleString()}
          tone="pink"
          icon={<Users className="w-5 h-5" />}
        />
        <KpiCard
          label="Gifts"
          value={giftsCount.toLocaleString()}
          tone="rose"
          icon={<Gift className="w-5 h-5" />}
        />
        <KpiCard
          label="Live Rooms"
          value={liveHosts.length.toLocaleString()}
          tone="violet"
          icon={<Video className="w-5 h-5" />}
        />
        <KpiCard
          label="Total Revenue"
          value={`$${totalRevenueUsd.toLocaleString()}`}
          tone="emerald"
          icon={<DollarSign className="w-5 h-5" />}
        />
        <KpiCard
          label="Coins in Ecosystem"
          value={
            totalCoinsPool >= 1_000_000
              ? `${(totalCoinsPool / 1_000_000).toFixed(2)}M`
              : totalCoinsPool.toLocaleString()
          }
          tone="gold"
          icon={<Coins className="w-5 h-5" />}
        />
      </div>

      {/* Main Analytics Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Revenue Overview Chart */}
        <section className="lg:col-span-8 nexo-card rounded-2xl p-5 sm:p-6 flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
              <h2 className="text-base font-semibold font-display text-white">Revenue Overview</h2>
              <p className="text-xs text-purple-200/60 mt-0.5">Live earnings synced from Firestore</p>
            </div>
            <div className="flex items-center gap-1 p-1 rounded-xl bg-white/[0.05] border border-purple-400/20">
              {(['7D', '30D', '90D', '12M'] as RangeKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setRange(key)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    range === key
                      ? 'nexo-btn-primary text-white shadow'
                      : 'text-purple-200/70 hover:text-white'
                  }`}
                >
                  {key}
                </button>
              ))}
            </div>
          </div>

          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
                <defs>
                  <linearGradient id="nexoRevFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ec4899" stopOpacity={0.55} />
                    <stop offset="55%" stopColor="#9333ea" stopOpacity={0.22} />
                    <stop offset="95%" stopColor="#1d0d3d" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="nexoRevStroke" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#f472b6" />
                    <stop offset="50%" stopColor="#c084fc" />
                    <stop offset="100%" stopColor="#ec4899" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(168,85,247,0.14)" vertical={false} />
                <XAxis
                  dataKey="label"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#c4b5fd', fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#a78bfa', fontSize: 12 }}
                  domain={[0, totalRevenueUsd > 0 ? 'auto' : 100]}
                  tickFormatter={(v) => (v >= 1000 ? `$${Math.round(v / 1000)}K` : `$${v}`)}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1b0b38',
                    border: '1px solid rgba(236,72,153,0.45)',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px',
                  }}
                  formatter={(value) => [`$${Number(value ?? 0).toLocaleString()}`, 'Revenue']}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="url(#nexoRevStroke)"
                  strokeWidth={3}
                  fill="url(#nexoRevFill)"
                  activeDot={{ r: 6, fill: '#ec4899', stroke: '#fff', strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Live Activity Donut & Hosts */}
        <section className="lg:col-span-4 nexo-card rounded-2xl p-5 sm:p-6 flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="text-base font-semibold font-display text-white">Live Activity</h2>
              <p className="text-xs text-purple-200/60 mt-0.5">Real-time overview</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('hosts')}
              className="inline-flex items-center gap-1 text-xs font-medium text-pink-300 hover:text-pink-200 cursor-pointer whitespace-nowrap"
            >
              View All
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex items-center gap-4 mb-5">
            <div className="relative w-32 h-32 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={donutData}
                    dataKey="value"
                    innerRadius={38}
                    outerRadius={54}
                    strokeWidth={0}
                    paddingAngle={hasActivity ? 3 : 0}
                  >
                    {donutData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-lg font-bold font-display text-white tabular-nums leading-none">
                  {liveHosts.length}
                </span>
                <span className="text-[10px] text-purple-200/65 mt-1">Live Now</span>
              </div>
            </div>

            <div className="space-y-2.5 flex-1 min-w-0 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 text-purple-200/75 truncate">
                  <span className="w-2.5 h-2.5 rounded-full bg-pink-500 shrink-0" />
                  Live Rooms
                </span>
                <span className="font-semibold text-white tabular-nums">{liveHosts.length}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 text-purple-200/75 truncate">
                  <span className="w-2.5 h-2.5 rounded-full bg-violet-500 shrink-0" />
                  Total Hosts
                </span>
                <span className="font-semibold text-white tabular-nums">{hosts.length}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 text-purple-200/75 truncate">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-800 shrink-0" />
                  Viewers
                </span>
                <span className="font-semibold text-white tabular-nums">
                  {totalWatching >= 1000
                    ? `${(totalWatching / 1000).toFixed(1)}K`
                    : totalWatching.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-2.5 mt-auto">
            {liveHosts.length === 0 ? (
              <p className="text-xs text-purple-200/55 py-4 text-center border border-dashed border-purple-400/20 rounded-xl">
                0 hosts live right now
              </p>
            ) : (
              liveHosts.slice(0, 3).map((host) => (
                <div
                  key={host.id}
                  className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06]"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <AvatarBadge name={host.name} color={host.avatarColor} size="sm" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-white truncate">
                        {host.name} is live
                      </p>
                      <p className="text-[11px] text-purple-200/60 tabular-nums">
                        {host.watching.toLocaleString()} watching
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-pink-500/20 border border-pink-400/40 text-[10px] font-bold text-pink-300 shrink-0">
                    <Radio className="w-3 h-3" />
                    LIVE
                  </span>
                </div>
              ))
            )}
          </div>
        </section>
      </div>

      {/* Recent Users Table */}
      {users.length === 0 ? (
        <EmptyCollectionState
          title="Everything is at 0 — ready for live data"
          description="Your Firestore database is clean. Add users, gifts, coin packages, or banners here and they will sync live to your app."
          primaryLabel="Add First User"
          onPrimary={onOpenAddUser}
        />
      ) : (
        <section className="nexo-card rounded-2xl overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-4 border-b border-white/[0.08]">
            <div>
              <h2 className="text-base font-semibold font-display text-white">Recent Users</h2>
              <p className="text-xs text-purple-200/60 mt-0.5">
                Latest registered users synced from Firestore
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onOpenAddUser}
                className="nexo-btn-primary inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5" />
                Add User
              </button>
              <button
                type="button"
                onClick={() => onNavigate('users')}
                className="px-3.5 py-2 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-purple-400/20 text-xs font-medium text-purple-100 cursor-pointer whitespace-nowrap"
              >
                Manage All
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-[11px] font-semibold text-purple-200/55 uppercase tracking-wider border-b border-white/[0.06]">
                  <th className="py-3 px-5">User</th>
                  <th className="py-3 px-4">Level</th>
                  <th className="py-3 px-4">Coins</th>
                  <th className="py-3 px-4">Joined</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-sm">
                {filteredUsers.map((user) => {
                  const isBanned = user.status !== 'active';
                  return (
                    <tr key={user.id} className="hover:bg-white/[0.03] transition-colors">
                      <td className="py-3 px-5">
                        <div className="flex items-center gap-3 min-w-[160px]">
                          <AvatarBadge name={user.displayName} color={user.avatarColor} size="sm" />
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-white truncate">
                              {user.displayName}
                            </p>
                            <p className="text-xs text-purple-200/55 truncate">{user.handle}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-violet-500/20 border border-violet-400/30 text-[11px] font-semibold text-violet-200 tabular-nums whitespace-nowrap">
                          LV {user.level}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-mono text-xs text-amber-300 tabular-nums whitespace-nowrap">
                        {user.coins.toLocaleString()}
                      </td>
                      <td className="py-3 px-4 text-xs text-purple-200/70 whitespace-nowrap">
                        {user.joinedDate}
                      </td>
                      <td className="py-3 px-4">
                        <StatusText
                          label={
                            user.status === 'device_banned'
                              ? 'Device Banned'
                              : user.status === 'banned'
                              ? 'Banned'
                              : 'Active'
                          }
                          tone={isBanned ? 'danger' : 'success'}
                        />
                      </td>
                      <td className="py-3 px-5">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => onAddCoins(user)}
                            className="px-3 py-1.5 rounded-lg bg-pink-500/15 hover:bg-pink-500/25 border border-pink-400/35 text-xs font-medium text-pink-200 cursor-pointer whitespace-nowrap"
                          >
                            + Add Coins
                          </button>
                          <button
                            type="button"
                            onClick={() => onToggleUserBan(user)}
                            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer whitespace-nowrap ${
                              isBanned
                                ? 'bg-emerald-500/15 hover:bg-emerald-500/25 border-emerald-400/35 text-emerald-200'
                                : 'bg-rose-500/15 hover:bg-rose-500/25 border-rose-400/35 text-rose-200'
                            }`}
                          >
                            {isBanned ? (
                              <>
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                Unban
                              </>
                            ) : (
                              <>
                                <Ban className="w-3.5 h-3.5" />
                                Ban
                              </>
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
