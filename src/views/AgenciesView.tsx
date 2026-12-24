import React, { useMemo, useState } from 'react';
import {
  Building2,
  Users,
  Video,
  DollarSign,
  Plus,
  Download,
  Check,
  Eye,
  XCircle,
  BadgeCheck,
} from 'lucide-react';
import type { AgencyRecord, AgencyStatus } from '../types/admin';
import { AvatarBadge, EmptyCollectionState, KpiCard, Modal, StatusText } from '../components/SharedUI';
import { exportToCsv } from '../lib/dataService';

interface AgenciesViewProps {
  agencies: AgencyRecord[];
  globalSearch: string;
  onCreateAgency: (payload: Omit<AgencyRecord, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  onUpdateAgency: (id: string, patch: Partial<AgencyRecord>) => Promise<void>;
}

export function AgenciesView({
  agencies,
  globalSearch,
  onCreateAgency,
  onUpdateAgency,
}: AgenciesViewProps) {
  const [tab, setTab] = useState<'all' | AgencyStatus>('all');
  const [showAdd, setShowAdd] = useState(false);
  const [viewing, setViewing] = useState<AgencyRecord | null>(null);

  const [name, setName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [commissionPct, setCommissionPct] = useState(0);
  const [hostsCount, setHostsCount] = useState(0);
  const [saving, setSaving] = useState(false);

  const pendingCount = agencies.filter((a) => a.status === 'pending').length;
  const totalHosts = agencies.reduce((sum, a) => sum + (Number(a.hostsCount) || 0), 0);
  const totalEarnings = agencies.reduce((sum, a) => sum + (Number(a.earnings) || 0), 0);

  const filtered = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    return agencies.filter((a) => {
      if (tab !== 'all' && a.status !== tab) return false;
      if (!q) return true;
      return (
        a.name.toLowerCase().includes(q) ||
        a.handle.toLowerCase().includes(q) ||
        a.ownerName.toLowerCase().includes(q)
      );
    });
  }, [agencies, tab, globalSearch]);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !ownerName.trim()) return;
    setSaving(true);
    try {
      const slug = name.trim().toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 24);
      const initials = name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((p) => p[0]?.toUpperCase() || 'A')
        .join('');
      const colors = ['#ec4899', '#8b5cf6', '#a855f7', '#f43f8e', '#6366f1'];
      await onCreateAgency({
        name: name.trim().slice(0, 60),
        handle: `@${slug || 'agency'}`,
        ownerName: ownerName.trim().slice(0, 60),
        hostsCount: Math.max(0, Number(hostsCount) || 0),
        commissionPct: Math.max(0, Math.min(100, Number(commissionPct) || 15)),
        earnings: 0,
        status: 'pending',
        verified: false,
        accentColor: colors[Math.floor(Math.random() * colors.length)],
        initials: initials || 'AG',
      });
      setName('');
      setOwnerName('');
      setShowAdd(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <KpiCard label="Total Agencies" value={agencies.length.toLocaleString()} tone="pink" icon={<Building2 className="w-5 h-5" />} />
        <KpiCard label="Pending Approval" value={pendingCount.toLocaleString()} tone="violet" icon={<Users className="w-5 h-5" />} />
        <KpiCard label="Total Hosts" value={totalHosts.toLocaleString()} tone="emerald" icon={<Video className="w-5 h-5" />} />
        <KpiCard label="Total Earnings" value={`$${totalEarnings.toLocaleString()}`} tone="gold" icon={<DollarSign className="w-5 h-5" />} />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white/[0.04] border border-purple-400/20">
          {([
            ['all', 'All Agencies'],
            ['pending', `Pending (${pendingCount})`],
            ['approved', 'Approved'],
            ['suspended', 'Suspended'],
          ] as Array<['all' | AgencyStatus, string]>).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap ${
                tab === id ? 'nexo-btn-primary text-white' : 'text-purple-200/70 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              exportToCsv(
                'nexo-agencies.csv',
                ['Agency', 'Handle', 'Owner', 'Hosts', 'Commission %', 'Earnings USD', 'Status'],
                filtered.map((a) => [a.name, a.handle, a.ownerName, a.hostsCount, a.commissionPct, a.earnings, a.status])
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
            Add Agency
          </button>
        </div>
      </div>

      {agencies.length === 0 ? (
        <EmptyCollectionState
          title="No agency partners yet"
          description="Add a talent agency partner directly in Firestore."
          primaryLabel="Add Agency"
          onPrimary={() => setShowAdd(true)}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((agency) => (
            <article key={agency.id} className="nexo-card rounded-2xl p-5 flex flex-col gap-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center font-display font-bold text-sm text-white shrink-0 border border-white/15"
                    style={{ background: `linear-gradient(135deg, ${agency.accentColor}, #2e1065)` }}
                  >
                    {agency.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h3 className="text-sm font-semibold text-white truncate">{agency.name}</h3>
                      {agency.verified && <BadgeCheck className="w-4 h-4 text-sky-400 shrink-0" />}
                    </div>
                    <p className="text-xs text-purple-200/60 truncate">{agency.handle}</p>
                  </div>
                </div>
                <StatusText
                  label={
                    agency.status === 'approved'
                      ? 'Approved'
                      : agency.status === 'suspended'
                      ? 'Suspended'
                      : 'Pending'
                  }
                  tone={
                    agency.status === 'approved'
                      ? 'success'
                      : agency.status === 'suspended'
                      ? 'danger'
                      : 'warning'
                  }
                />
              </div>

              <div className="flex items-center gap-2.5 py-2.5 px-3 rounded-xl bg-white/[0.04] border border-white/[0.06]">
                <AvatarBadge name={agency.ownerName} color={agency.accentColor} size="sm" />
                <div className="min-w-0">
                  <p className="text-[11px] text-purple-200/55">Owner</p>
                  <p className="text-xs font-medium text-white truncate">{agency.ownerName}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 text-xs">
                <div>
                  <p className="text-purple-200/55">Hosts</p>
                  <p className="text-sm font-bold font-mono text-white tabular-nums mt-0.5">
                    {agency.hostsCount}
                  </p>
                </div>
                <div>
                  <p className="text-purple-200/55">Commission</p>
                  <p className="text-sm font-bold font-mono text-pink-300 tabular-nums mt-0.5">
                    {agency.commissionPct}%
                  </p>
                </div>
                <div>
                  <p className="text-purple-200/55">Earnings</p>
                  <p className="text-sm font-bold font-mono text-white tabular-nums mt-0.5">
                    ${agency.earnings.toLocaleString()}
                  </p>
                </div>
              </div>

              <div>
                <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-violet-500 to-pink-500"
                    style={{ width: `${Math.min(100, Math.max(8, agency.commissionPct * 3))}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 mt-auto">
                <button
                  type="button"
                  onClick={() => void onUpdateAgency(agency.id, { status: 'approved', verified: true })}
                  className="flex-1 h-9 nexo-btn-primary inline-flex items-center justify-center gap-1.5 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap"
                >
                  <Check className="w-3.5 h-3.5" />
                  Approve
                </button>
                <button
                  type="button"
                  onClick={() => setViewing(agency)}
                  className="h-9 px-3.5 inline-flex items-center gap-1.5 rounded-xl bg-white/[0.06] hover:bg-white/12 border border-purple-400/20 text-xs font-medium text-purple-100 cursor-pointer whitespace-nowrap"
                >
                  <Eye className="w-3.5 h-3.5" />
                  View
                </button>
                <button
                  type="button"
                  onClick={() => void onUpdateAgency(agency.id, { status: 'suspended' })}
                  title="Suspend Agency"
                  aria-label={`Suspend ${agency.name}`}
                  className="h-9 w-9 inline-flex items-center justify-center rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/30 text-rose-200 cursor-pointer shrink-0"
                >
                  <XCircle className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      <Modal open={showAdd} title="Add Agency Partner" onClose={() => setShowAdd(false)}>
        <form onSubmit={handleAdd} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-purple-200/80 mb-1.5">Agency Name</label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Velvet Nights"
              className="w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white focus:border-pink-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-purple-200/80 mb-1.5">Owner Name</label>
            <input
              required
              value={ownerName}
              onChange={(e) => setOwnerName(e.target.value)}
              placeholder="e.g. Sophia Ramirez"
              className="w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white focus:border-pink-400 focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-purple-200/80 mb-1.5">Hosts Count</label>
              <input
                type="number"
                min={0}
                value={hostsCount}
                onChange={(e) => setHostsCount(Number(e.target.value))}
                className="w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white font-mono focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-purple-200/80 mb-1.5">Commission (%)</label>
              <input
                type="number"
                min={0}
                max={100}
                value={commissionPct}
                onChange={(e) => setCommissionPct(Number(e.target.value))}
                className="w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-purple-400/25 text-sm text-white font-mono focus:outline-none"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setShowAdd(false)} className="px-4 py-2 rounded-xl bg-white/5 text-xs text-purple-100 cursor-pointer">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="nexo-btn-primary px-5 py-2 rounded-xl text-xs font-semibold cursor-pointer disabled:opacity-50">
              {saving ? 'Saving…' : 'Create Agency'}
            </button>
          </div>
        </form>
      </Modal>

      <Modal open={Boolean(viewing)} title={viewing?.name || 'Agency'} subtitle={viewing?.handle} onClose={() => setViewing(null)}>
        {viewing && (
          <div className="space-y-4 text-sm">
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-white/[0.04] p-3 border border-white/10">
                <p className="text-purple-200/60">Owner</p>
                <p className="text-white font-semibold mt-0.5">{viewing.ownerName}</p>
              </div>
              <div className="rounded-xl bg-white/[0.04] p-3 border border-white/10">
                <p className="text-purple-200/60">Status</p>
                <p className="text-white font-semibold capitalize mt-0.5">{viewing.status}</p>
              </div>
              <div className="rounded-xl bg-white/[0.04] p-3 border border-white/10">
                <p className="text-purple-200/60">Commission</p>
                <p className="text-pink-300 font-mono font-bold mt-0.5">{viewing.commissionPct}%</p>
              </div>
              <div className="rounded-xl bg-white/[0.04] p-3 border border-white/10">
                <p className="text-purple-200/60">Total Earnings</p>
                <p className="text-white font-mono font-bold mt-0.5">${viewing.earnings.toLocaleString()}</p>
              </div>
            </div>
            <div className="flex justify-end">
              <button type="button" onClick={() => setViewing(null)} className="nexo-btn-primary px-5 py-2 rounded-xl text-xs font-semibold cursor-pointer">
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
