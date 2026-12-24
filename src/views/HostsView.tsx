import React, { useMemo, useState } from 'react';
import {
  Users,
  ShieldCheck,
  Radio,
  DollarSign,
  Plus,
  Check,
  X,
  Eye,
  Crown,
} from 'lucide-react';
import type { HostRecord, HostStatus } from '../types/admin';
import { AvatarBadge, EmptyCollectionState, KpiCard, Modal, StatusText } from '../components/SharedUI';

interface HostsViewProps {
  hosts: HostRecord[];
  globalSearch: string;
  onCreateHost: (payload: Omit<HostRecord, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  onUpdateHost: (id: string, patch: Partial<HostRecord>) => Promise<void>;
}

export function HostsView({
  hosts,
  globalSearch,
  onCreateHost,
  onUpdateHost,
}: HostsViewProps) {
  const [tab, setTab] = useState<'all' | HostStatus | 'live'>('all');
  const [countryFilter, setCountryFilter] = useState('all');
  const [selectedHost, setSelectedHost] = useState<HostRecord | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [name, setName] = useState('');
  const [country, setCountry] = useState('Pakistan');
  const [level, setLevel] = useState(1);
  const [earnings, setEarnings] = useState(0);
  const [saving, setSaving] = useState(false);

  const pendingCount = hosts.filter((h) => h.status === 'pending').length;
  const liveCount = hosts.filter((h) => h.isLive).length;
  const totalEarnings = hosts.reduce((sum, h) => sum + (Number(h.earnings) || 0), 0);
  const countries = useMemo(() => Array.from(new Set(hosts.map((h) => h.country))).sort(), [hosts]);

  const filtered = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    return hosts.filter((h) => {
      if (tab === 'live' && !h.isLive) return false;
      if (tab !== 'all' && tab !== 'live' && h.status !== tab) return false;
      if (countryFilter !== 'all' && h.country !== countryFilter) return false;
      if (!q) return true;
      return (
        h.name.toLowerCase().includes(q) ||
        h.hostCode.toLowerCase().includes(q) ||
        h.country.toLowerCase().includes(q)
      );
    });
  }, [hosts, tab, countryFilter, globalSearch]);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSaving(true);
    try {
      const codeMap: Record<string, string> = {
        Pakistan: 'PK',
        Spain: 'ES',
        'United Kingdom': 'GB',
        Brazil: 'BR',
        UAE: 'AE',
        Italy: 'IT',
        India: 'IN',
        'United States': 'US',
      };
      await onCreateHost({
        name: name.trim().slice(0, 60),
        hostCode: `HST-${Math.floor(2500 + Math.random() * 7000)}`,
        country,
        countryFlag: codeMap[country] || 'GL',
        level: Math.max(1, Math.min(500, Number(level) || 1)),
        earnings: Math.max(0, Number(earnings) || 0),
        earningsDelta: 0,
        isLive: false,
        watching: 0,
        status: 'pending',
        appliedDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
        avatarColor: '#ec4899',
      });
      setName('');
      setShowAdd(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <KpiCard label="Total Hosts" value={hosts.length.toLocaleString()} tone="pink" icon={<Users className="w-5 h-5" />} />
        <KpiCard label="Pending Approval" value={pendingCount.toLocaleString()} tone="emerald" icon={<ShieldCheck className="w-5 h-5" />} />
        <KpiCard label="Currently Live" value={liveCount.toLocaleString()} tone="rose" icon={<Radio className="w-5 h-5" />} />
        <KpiCard label="Total Earnings" value={`$${totalEarnings.toLocaleString()}`} tone="gold" icon={<DollarSign className="w-5 h-5" />} />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white/[0.04] border border-purple-400/20">
          {([
            ['all', 'All Hosts'],
            ['pending', `Pending (${pendingCount})`],
            ['approved', 'Approved'],
            ['rejected', 'Rejected'],
            ['live', 'Live Now'],
          ] as Array<['all' | HostStatus | 'live', string]>).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap transition-all ${
                tab === id ? 'nexo-btn-primary text-white' : 'text-purple-200/70 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <select
            value={countryFilter}
            onChange={(e) => setCountryFilter(e.target.value)}
            aria-label="Filter by country"
            className="h-9 px-3 rounded-xl bg-[#1a0b36] border border-purple-400/25 text-xs text-purple-100 focus:outline-none focus:border-pink-400"
          >
            <option value="all">All Countries</option>
            {countries.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => setShowAdd(true)}
            className="h-9 nexo-btn-primary inline-flex items-center gap-1.5 px-4 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Host
          </button>
        </div>
      </div>

      {hosts.length === 0 ? (
        <EmptyCollectionState
          title="No host applications yet"
          description="Add a live streaming host directly in Firestore."
          primaryLabel="Add Host"
          onPrimary={() => setShowAdd(true)}
        />
      ) : (
        <div className="nexo-card rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-[11px] font-semibold text-purple-200/55 uppercase tracking-wider border-b border-white/[0.08]">
                  <th className="py-3.5 px-5">Host</th>
                  <th className="py-3.5 px-3">Country</th>
                  <th className="py-3.5 px-3">Level</th>
                  <th className="py-3.5 px-3">Earnings</th>
                  <th className="py-3.5 px-3">Live Status</th>
                  <th className="py-3.5 px-3">Applied</th>
                  <th className="py-3.5 px-3">Status</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-xs">
                {filtered.map((host) => (
                  <tr key={host.id} className="hover:bg-white/[0.03] transition-colors">
                    <td className="py-3 px-5">
                      <div className="flex items-center gap-3 min-w-[160px]">
                        <AvatarBadge name={host.name} color={host.avatarColor} size="sm" />
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-white truncate">{host.name}</p>
                          <p className="text-[11px] font-mono text-purple-200/55">{host.hostCode}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-purple-100 whitespace-nowrap">
                      <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-white/10 mr-1.5">
                        {host.countryFlag}
                      </span>
                      {host.country}
                    </td>
                    <td className="py-3 px-3">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500/15 border border-amber-400/35 text-amber-200 font-semibold tabular-nums whitespace-nowrap">
                        <Crown className="w-3 h-3" />
                        LV {host.level}
                      </span>
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <div className="font-mono font-semibold text-white tabular-nums">
                        ${host.earnings.toLocaleString()}
                      </div>
                      <div className="text-[11px] text-emerald-400 tabular-nums">
                        +{host.earningsDelta}%
                      </div>
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      {host.isLive ? (
                        <div>
                          <span className="inline-flex items-center gap-1 text-pink-400 font-semibold">
                            <Radio className="w-3 h-3" />
                            LIVE
                          </span>
                          <p className="text-[11px] text-purple-200/60 tabular-nums">
                            {host.watching.toLocaleString()} watching
                          </p>
                        </div>
                      ) : (
                        <span className="text-purple-200/50">Offline</span>
                      )}
                    </td>
                    <td className="py-3 px-3 text-purple-200/70 whitespace-nowrap">{host.appliedDate}</td>
                    <td className="py-3 px-3">
                      <StatusText
                        label={host.status === 'approved' ? 'Approved' : host.status === 'rejected' ? 'Rejected' : 'Pending'}
                        tone={host.status === 'approved' ? 'success' : host.status === 'rejected' ? 'danger' : 'warning'}
                      />
                    </td>
                    <td className="py-3 px-5">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => void onUpdateHost(host.id, { status: 'approved' })}
                          className="nexo-btn-primary inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap"
                        >
                          <Check className="w-3.5 h-3.5" />
                          Approve
                        </button>
                        <button
                          type="button"
                          onClick={() => void onUpdateHost(host.id, { status: 'rejected', isLive: false, watching: 0 })}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/35 text-rose-200 text-xs font-medium cursor-pointer whitespace-nowrap"
                        >
                          <X className="w-3.5 h-3.5" />
                          Reject
                        </button>
                        <button
                          type="button"
                          onClick={() => setSelectedHost(host)}
                          aria-label={`View ${host.name}`}
                          className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 border border-purple-400/20 text-purple-200 flex items-center justify-center cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Details Modal */}
      <Modal
        open={Boolean(selectedHost)}
        title={selectedHost?.name || 'Host Details'}
        subtitle={selectedHost?.hostCode}
        onClose={() => setSelectedHost(null)}
      >
        {selectedHost && (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <AvatarBadge name={selectedHost.name} color={selectedHost.avatarColor} size="lg" />
              <div>
                <p className="text-base font-semibold text-white">{selectedHost.name}</p>
                <p className="text-xs text-purple-200/70">
                  {selectedHost.country} · Level {selectedHost.level} · Applied {selectedHost.appliedDate}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-white/[0.04] p-3 border border-white/10">
                <p className="text-purple-200/60">Total Earnings</p>
                <p className="text-lg font-bold font-mono text-white mt-0.5 tabular-nums">
                  ${selectedHost.earnings.toLocaleString()}
                </p>
              </div>
              <div className="rounded-xl bg-white/[0.04] p-3 border border-white/10">
                <p className="text-purple-200/60">Live Viewers</p>
                <p className="text-lg font-bold font-mono text-white mt-0.5 tabular-nums">
                  {selectedHost.isLive ? selectedHost.watching.toLocaleString() : 'Offline'}
                </p>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={async () => {
                  await onUpdateHost(selectedHost.id, {
                    isLive: !selectedHost.isLive,
                    watching: 0,
                  });
                  setSelectedHost(null);
                }}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-medium text-white cursor-pointer"
              >
                {selectedHost.isLive ? 'Set Offline' : 'Set Live'}
              </button>
              <button
                type="button"
                onClick={() => setSelectedHost(null)}
                className="nexo-btn-primary px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Add Host Modal */}
      <Modal open={showAdd} title="Add New Host" onClose={() => setShowAdd(false)}>
        <form onSubmit={handleAdd} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-purple-200/80 mb-1.5">Host Name</label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Ayesha Malik"
              className="w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white focus:border-pink-400 focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-3 sm:col-span-1">
              <label className="block text-xs font-medium text-purple-200/80 mb-1.5">Country</label>
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full h-10 px-3 rounded-xl bg-[#1a0b36] border border-purple-400/25 text-sm text-white focus:border-pink-400 focus:outline-none"
              >
                {['Pakistan', 'Spain', 'United Kingdom', 'Brazil', 'UAE', 'Italy', 'India', 'United States'].map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-purple-200/80 mb-1.5">Level</label>
              <input
                type="number"
                min={1}
                max={500}
                value={level}
                onChange={(e) => setLevel(Number(e.target.value))}
                className="w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white font-mono focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-purple-200/80 mb-1.5">Earnings ($)</label>
              <input
                type="number"
                min={0}
                value={earnings}
                onChange={(e) => setEarnings(Number(e.target.value))}
                className="w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white font-mono focus:outline-none"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setShowAdd(false)} className="px-4 py-2 rounded-xl bg-white/5 text-xs text-purple-100 cursor-pointer">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="nexo-btn-primary px-5 py-2 rounded-xl text-xs font-semibold cursor-pointer disabled:opacity-50">
              {saving ? 'Saving…' : 'Add Host'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
