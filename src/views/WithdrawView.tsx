import React, { useMemo, useState } from 'react';
import {
  Wallet,
  ShieldAlert,
  CheckCircle2,
  Coins,
  Check,
  X,
  ShieldCheck,
  CreditCard,
  UserCheck,
} from 'lucide-react';
import type { KycStatus, WithdrawRequestRecord, WithdrawStatus } from '../types/admin';
import { AvatarBadge, KpiCard, StatusText } from '../components/SharedUI';

interface WithdrawViewProps {
  requests: WithdrawRequestRecord[];
  globalSearch: string;
  onUpdateRequest: (id: string, patch: Partial<WithdrawRequestRecord>) => Promise<void>;
}

export function WithdrawView({
  requests,
  globalSearch,
  onUpdateRequest,
}: WithdrawViewProps) {
  const [tab, setTab] = useState<'all' | WithdrawStatus | 'kyc_pending'>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const pendingAmount = requests
    .filter((r) => r.status === 'pending')
    .reduce((sum, r) => sum + (Number(r.amountUsd) || 0), 0);
  const kycPendingCount = requests.filter((r) => r.kycStatus === 'pending').length;
  const approvedCount = requests.filter((r) => r.status === 'approved').length;
  const totalPaid = requests
    .filter((r) => r.status === 'approved')
    .reduce((sum, r) => sum + (Number(r.amountUsd) || 0), 0);

  const filtered = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    return requests.filter((r) => {
      if (tab === 'kyc_pending' && r.kycStatus !== 'pending') return false;
      if (tab !== 'all' && tab !== 'kyc_pending' && r.status !== tab) return false;
      if (!q) return true;
      return (
        r.userName.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.userCode.toLowerCase().includes(q)
      );
    });
  }, [requests, tab, globalSearch]);

  const selected = useMemo(() => {
    if (selectedId) {
      const match = requests.find((r) => r.id === selectedId);
      if (match) return match;
    }
    return filtered[0] || requests[0] || null;
  }, [selectedId, filtered, requests]);

  const handleKycAction = async (req: WithdrawRequestRecord, kycStatus: KycStatus) => {
    await onUpdateRequest(req.id, { kycStatus });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <KpiCard label="Pending Withdraws" value={`$${pendingAmount.toLocaleString()}`} tone="pink" icon={<Wallet className="w-5 h-5" />} />
        <KpiCard label="KYC Pending" value={kycPendingCount.toLocaleString()} tone="violet" icon={<ShieldAlert className="w-5 h-5" />} />
        <KpiCard label="Approved Requests" value={approvedCount.toLocaleString()} tone="emerald" icon={<CheckCircle2 className="w-5 h-5" />} />
        <KpiCard label="Total Paid" value={`$${totalPaid.toLocaleString()}`} tone="gold" icon={<Coins className="w-5 h-5" />} />
      </div>

      {/* Security Policy Banner */}
      <div className="nexo-card rounded-2xl px-5 py-4 flex items-center gap-4 border-pink-400/30">
        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center text-white shrink-0">
          <ShieldAlert className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-sm font-semibold text-white">KYC required before withdraw</h2>
          <p className="text-xs text-purple-200/70 mt-0.5">
            Users must complete identity verification before any withdrawal can be approved. Approve KYC in the right panel to unlock payouts.
          </p>
        </div>
      </div>

      {requests.length === 0 ? (
        <div className="nexo-card rounded-2xl p-10 text-center">
          <h3 className="text-base font-semibold text-white">No withdrawal requests yet (0 pending)</h3>
          <p className="text-sm text-purple-200/65 mt-1">Payout requests and KYC verifications submitted in your app will appear here live.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
          {/* Left: Requests Table */}
          <div className="xl:col-span-8 nexo-card rounded-2xl overflow-hidden">
            <div className="p-4 border-b border-white/[0.08] flex flex-wrap items-center gap-1.5">
              {([
                ['all', 'All'],
                ['pending', 'Pending'],
                ['approved', 'Approved'],
                ['rejected', 'Rejected'],
                ['kyc_pending', 'KYC Pending'],
              ] as Array<['all' | WithdrawStatus | 'kyc_pending', string]>).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap ${
                    tab === id ? 'nexo-btn-primary text-white' : 'text-purple-200/70 hover:text-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="text-[11px] font-semibold text-purple-200/55 uppercase tracking-wider border-b border-white/[0.06]">
                    <th className="py-3 px-4">User</th>
                    <th className="py-3 px-3">Amount</th>
                    <th className="py-3 px-3">Method</th>
                    <th className="py-3 px-3">KYC Status</th>
                    <th className="py-3 px-3">Payout</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] text-xs">
                  {filtered.map((req) => {
                    const isSelected = selected?.id === req.id;
                    const canApprove = req.kycStatus === 'verified';
                    return (
                      <tr
                        key={req.id}
                        onClick={() => setSelectedId(req.id)}
                        className={`cursor-pointer transition-colors ${
                          isSelected ? 'bg-pink-500/10' : 'hover:bg-white/[0.03]'
                        }`}
                      >
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2.5 min-w-[140px]">
                            <AvatarBadge name={req.userName} color={req.avatarColor} size="sm" />
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-white truncate">{req.userName}</p>
                              <p className="text-[11px] text-purple-200/55 truncate">{req.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-3 font-mono font-semibold text-white tabular-nums whitespace-nowrap">
                          ${req.amountUsd.toLocaleString()}
                        </td>
                        <td className="py-3 px-3 text-purple-100 whitespace-nowrap">{req.method}</td>
                        <td className="py-3 px-3">
                          <StatusText
                            label={req.kycStatus === 'verified' ? 'Verified' : req.kycStatus === 'rejected' ? 'Rejected' : 'Pending'}
                            tone={req.kycStatus === 'verified' ? 'success' : req.kycStatus === 'rejected' ? 'danger' : 'warning'}
                          />
                        </td>
                        <td className="py-3 px-3">
                          <StatusText
                            label={req.status === 'approved' ? 'Approved' : req.status === 'rejected' ? 'Rejected' : 'Pending'}
                            tone={req.status === 'approved' ? 'success' : req.status === 'rejected' ? 'danger' : 'info'}
                          />
                        </td>
                        <td className="py-3 px-4" onClick={(e) => e.stopPropagation()}>
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              type="button"
                              disabled={!canApprove || req.status === 'approved'}
                              title={canApprove ? 'Approve Withdrawal' : 'Verify KYC first'}
                              onClick={() => void onUpdateRequest(req.id, { status: 'approved' })}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/35 text-emerald-200 font-medium cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
                            >
                              <Check className="w-3 h-3" />
                              Approve
                            </button>
                            <button
                              type="button"
                              onClick={() => void onUpdateRequest(req.id, { status: 'rejected' })}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/35 text-rose-200 font-medium cursor-pointer whitespace-nowrap"
                            >
                              <X className="w-3 h-3" />
                              Reject
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right: KYC Verification Inspector */}
          {selected && (
            <aside className="xl:col-span-4 nexo-card rounded-2xl p-5 space-y-4 sticky top-24">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-semibold font-display text-white">KYC Verification</h3>
                  <p className="text-xs text-purple-200/60">Selected user documents</p>
                </div>
                <StatusText
                  label={selected.kycStatus === 'verified' ? 'Verified' : selected.kycStatus === 'rejected' ? 'Rejected' : 'Pending'}
                  tone={selected.kycStatus === 'verified' ? 'success' : selected.kycStatus === 'rejected' ? 'danger' : 'warning'}
                />
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.04] border border-white/[0.06]">
                <AvatarBadge name={selected.userName} color={selected.avatarColor} size="md" />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white truncate">{selected.userName}</p>
                  <p className="text-xs text-purple-200/60 truncate">
                    {selected.handle} · ID: {selected.userCode}
                  </p>
                </div>
              </div>

              <dl className="space-y-2 text-xs">
                {[
                  ['Full Name', selected.userName],
                  ['Email', selected.email],
                  ['Date of Birth', selected.dob],
                  ['Country', selected.country],
                  ['ID Type', selected.idType],
                  ['ID Number', selected.idNumberMasked],
                ].map(([label, val]) => (
                  <div key={label} className="flex items-center justify-between gap-2 py-1 border-b border-white/[0.05]">
                    <dt className="text-purple-200/60">{label}</dt>
                    <dd className="text-white font-medium text-right font-mono">{val}</dd>
                  </div>
                ))}
              </dl>

              {/* Stylized ID Card Front/Back + Selfie Inspection Cards */}
              <div className="space-y-2.5">
                <p className="text-[11px] font-medium text-purple-200/70">ID Card Front</p>
                <div className="rounded-xl p-4 bg-gradient-to-br from-slate-100/95 via-purple-100/90 to-pink-100/85 text-slate-900 border border-white/40 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <AvatarBadge name={selected.userName} color={selected.avatarColor} size="md" />
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold tracking-wider text-purple-900 uppercase">
                        {selected.idType}
                      </p>
                      <p className="text-xs font-bold truncate">{selected.userName}</p>
                      <p className="text-[11px] font-mono text-slate-700">{selected.idNumberMasked}</p>
                    </div>
                  </div>
                  <CreditCard className="w-6 h-6 text-purple-700/70 shrink-0" />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl p-3 bg-white/[0.06] border border-purple-400/20 text-center">
                    <p className="text-[10px] text-purple-200/60 mb-1">ID Card Back</p>
                    <div className="h-12 rounded-lg bg-slate-200/90 flex items-center justify-center">
                      <div className="w-20 h-4 bg-[repeating-linear-gradient(90deg,#1e1b4b_0px,#1e1b4b_2px,transparent_2px,transparent_4px)]" />
                    </div>
                  </div>
                  <div className="rounded-xl p-3 bg-white/[0.06] border border-purple-400/20 text-center">
                    <p className="text-[10px] text-purple-200/60 mb-1">Selfie Match</p>
                    <div className="h-12 rounded-lg bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center gap-1.5 text-emerald-300 text-xs font-semibold">
                      <UserCheck className="w-4 h-4" />
                      {selected.selfieConfidence}%
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 px-3 py-2 flex items-center gap-2 text-xs text-emerald-200">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Selfie match score: {selected.selfieConfidence}% confidence</span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => void handleKycAction(selected, 'verified')}
                  className="h-10 nexo-btn-primary rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4" />
                  Approve KYC
                </button>
                <button
                  type="button"
                  onClick={() => void handleKycAction(selected, 'rejected')}
                  className="h-10 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/35 text-xs font-semibold text-rose-200 inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                  Reject KYC
                </button>
              </div>
              <p className="text-[11px] text-center text-purple-200/55">
                KYC approval unlocks withdrawal approval for this user.
              </p>
            </aside>
          )}
        </div>
      )}
    </div>
  );
}
